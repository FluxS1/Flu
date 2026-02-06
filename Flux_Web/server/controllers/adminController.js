import prisma from '../config/database.js';
import { AppError } from '../middleware/errorHandler.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { logSecurityEvent } from '../middleware/auth.js';

// Authentication
export const verifyAccessCode = async (req, res) => {
  const { accessCode } = req.body;

  if (!accessCode) {
    throw new AppError('Access code is required', 400);
  }

  // Check if access code matches
  if (accessCode !== process.env.ADMIN_ACCESS_CODE) {
    await logSecurityEvent('INVALID_ACCESS_CODE_ATTEMPT', 'WARNING', req, `Invalid access code: ${accessCode}`);
    throw new AppError('Invalid access code', 401);
  }

  // Find or create admin credentials
  let adminCreds = await prisma.adminCredentials.findUnique({
    where: { accessCode }
  });

  if (!adminCreds) {
    adminCreds = await prisma.adminCredentials.create({
      data: { accessCode, isActive: true }
    });
  }

  if (!adminCreds.isActive) {
    await logSecurityEvent('INACTIVE_ADMIN_ACCESS_ATTEMPT', 'WARNING', req);
    throw new AppError('Access denied', 403);
  }

  // Update last used
  await prisma.adminCredentials.update({
    where: { id: adminCreds.id },
    data: { lastUsedAt: new Date() }
  });

  // Generate JWT token
  const token = jwt.sign(
    { accessCode, role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  await logSecurityEvent('ADMIN_LOGIN_SUCCESS', 'INFO', req);

  res.json({
    status: 'success',
    message: 'Access granted',
    data: { token }
  });
};

// Dashboard
export const getDashboardStats = async (req, res) => {
  const [
    totalProducts,
    totalCategories,
    totalReviews,
    totalRatings,
    pendingReviews,
    pendingRatings,
    customRequests,
    pendingRequests
  ] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.review.count(),
    prisma.rating.count(),
    prisma.review.count({ where: { isApproved: false } }),
    prisma.rating.count({ where: { isApproved: false } }),
    prisma.customRequest.count(),
    prisma.customRequest.count({ where: { status: 'PENDING' } })
  ]);

  res.json({
    status: 'success',
    data: {
      products: { total: totalProducts },
      categories: { total: totalCategories },
      reviews: { total: totalReviews, pending: pendingReviews },
      ratings: { total: totalRatings, pending: pendingRatings },
      customRequests: { total: customRequests, pending: pendingRequests }
    }
  });
};

// Category Management
export const getAdminCategories = async (req, res) => {
  const categories = await prisma.category.findMany({
    include: {
      subcategories: true,
      parent: true,
      _count: { select: { products: true } }
    },
    orderBy: { displayOrder: 'asc' }
  });

  res.json({ status: 'success', data: categories });
};

export const createCategory = async (req, res) => {
  const { name, slug, description, image, parentId, displayOrder, isActive } = req.body;

  if (!name || !slug) {
    throw new AppError('Name and slug are required', 400);
  }

  const category = await prisma.category.create({
    data: {
      name,
      slug,
      description,
      image,
      parentId,
      displayOrder: displayOrder || 0,
      isActive: isActive !== undefined ? isActive : true
    }
  });

  await prisma.activityLog.create({
    data: {
      action: 'CATEGORY_CREATED',
      entity: 'Category',
      entityId: category.id,
      details: `Category "${name}" created`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.status(201).json({ status: 'success', data: category });
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name, slug, description, image, parentId, displayOrder, isActive } = req.body;

  const category = await prisma.category.update({
    where: { id },
    data: {
      ...(name && { name }),
      ...(slug && { slug }),
      ...(description !== undefined && { description }),
      ...(image !== undefined && { image }),
      ...(parentId !== undefined && { parentId }),
      ...(displayOrder !== undefined && { displayOrder }),
      ...(isActive !== undefined && { isActive })
    }
  });

  await prisma.activityLog.create({
    data: {
      action: 'CATEGORY_UPDATED',
      entity: 'Category',
      entityId: category.id,
      details: `Category "${category.name}" updated`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: category });
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;

  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) {
    throw new AppError('Category not found', 404);
  }

  await prisma.category.delete({ where: { id } });

  await prisma.activityLog.create({
    data: {
      action: 'CATEGORY_DELETED',
      entity: 'Category',
      entityId: id,
      details: `Category "${category.name}" deleted`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', message: 'Category deleted successfully' });
};

// Product Management
export const getAdminProducts = async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      include: {
        category: true,
        discount: true,
        _count: { select: { reviews: true, ratings: true } }
      },
      skip,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' }
    }),
    prisma.product.count()
  ]);

  res.json({
    status: 'success',
    data: {
      products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};

export const createProduct = async (req, res) => {
  const {
    name, slug, shortDescription, fullDescription, features,
    price, originalPrice, images, categoryId, tags,
    isActive, isFeatured, discountId
  } = req.body;

  if (!name || !slug || !price || !categoryId) {
    throw new AppError('Name, slug, price, and category are required', 400);
  }

  const product = await prisma.product.create({
    data: {
      name,
      slug,
      shortDescription,
      fullDescription,
      features: features || [],
      price,
      originalPrice,
      images: images || [],
      categoryId,
      tags: tags || [],
      isActive: isActive !== undefined ? isActive : true,
      isFeatured: isFeatured || false,
      discountId
    }
  });

  await prisma.activityLog.create({
    data: {
      action: 'PRODUCT_CREATED',
      entity: 'Product',
      entityId: product.id,
      details: `Product "${name}" created`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.status(201).json({ status: 'success', data: product });
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const product = await prisma.product.update({
    where: { id },
    data: updateData
  });

  await prisma.activityLog.create({
    data: {
      action: 'PRODUCT_UPDATED',
      entity: 'Product',
      entityId: product.id,
      details: `Product "${product.name}" updated`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: product });
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  await prisma.product.delete({ where: { id } });

  await prisma.activityLog.create({
    data: {
      action: 'PRODUCT_DELETED',
      entity: 'Product',
      entityId: id,
      details: `Product "${product.name}" deleted`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', message: 'Product deleted successfully' });
};

// Discount Management
export const getDiscounts = async (req, res) => {
  const discounts = await prisma.discount.findMany({
    include: {
      _count: { select: { products: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  res.json({ status: 'success', data: discounts });
};

export const createDiscount = async (req, res) => {
  const { name, type, value, startDate, endDate, isActive } = req.body;

  if (!name || !type || !value) {
    throw new AppError('Name, type, and value are required', 400);
  }

  const discount = await prisma.discount.create({
    data: {
      name,
      type,
      value,
      startDate: startDate ? new Date(startDate) : null,
      endDate: endDate ? new Date(endDate) : null,
      isActive: isActive !== undefined ? isActive : true
    }
  });

  await prisma.activityLog.create({
    data: {
      action: 'DISCOUNT_CREATED',
      entity: 'Discount',
      entityId: discount.id,
      details: `Discount "${name}" created`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.status(201).json({ status: 'success', data: discount });
};

export const updateDiscount = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  if (updateData.startDate) updateData.startDate = new Date(updateData.startDate);
  if (updateData.endDate) updateData.endDate = new Date(updateData.endDate);

  const discount = await prisma.discount.update({
    where: { id },
    data: updateData
  });

  await prisma.activityLog.create({
    data: {
      action: 'DISCOUNT_UPDATED',
      entity: 'Discount',
      entityId: discount.id,
      details: `Discount "${discount.name}" updated`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: discount });
};

export const deleteDiscount = async (req, res) => {
  const { id } = req.params;

  const discount = await prisma.discount.findUnique({ where: { id } });
  if (!discount) {
    throw new AppError('Discount not found', 404);
  }

  await prisma.discount.delete({ where: { id } });

  await prisma.activityLog.create({
    data: {
      action: 'DISCOUNT_DELETED',
      entity: 'Discount',
      entityId: id,
      details: `Discount "${discount.name}" deleted`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', message: 'Discount deleted successfully' });
};

// Review Management
export const getReviews = async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  let where = {};
  if (status === 'pending') where.isApproved = false;
  if (status === 'approved') where.isApproved = true;

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where,
      include: { product: true },
      skip,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' }
    }),
    prisma.review.count({ where })
  ]);

  res.json({
    status: 'success',
    data: {
      reviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};

export const approveReview = async (req, res) => {
  const { id } = req.params;

  const review = await prisma.review.update({
    where: { id },
    data: { isApproved: true }
  });

  await prisma.activityLog.create({
    data: {
      action: 'REVIEW_APPROVED',
      entity: 'Review',
      entityId: id,
      details: `Review approved`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: review });
};

export const rejectReview = async (req, res) => {
  const { id } = req.params;

  const review = await prisma.review.update({
    where: { id },
    data: { isApproved: false }
  });

  await prisma.activityLog.create({
    data: {
      action: 'REVIEW_REJECTED',
      entity: 'Review',
      entityId: id,
      details: `Review rejected`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: review });
};

export const deleteReview = async (req, res) => {
  const { id } = req.params;

  await prisma.review.delete({ where: { id } });

  await prisma.activityLog.create({
    data: {
      action: 'REVIEW_DELETED',
      entity: 'Review',
      entityId: id,
      details: `Review deleted`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', message: 'Review deleted successfully' });
};

// Rating Management
export const getRatings = async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  let where = {};
  if (status === 'pending') where.isApproved = false;
  if (status === 'approved') where.isApproved = true;

  const [ratings, total] = await Promise.all([
    prisma.rating.findMany({
      where,
      include: { product: true },
      skip,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' }
    }),
    prisma.rating.count({ where })
  ]);

  res.json({
    status: 'success',
    data: {
      ratings,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};

export const approveRating = async (req, res) => {
  const { id } = req.params;

  const rating = await prisma.rating.update({
    where: { id },
    data: { isApproved: true }
  });

  await prisma.activityLog.create({
    data: {
      action: 'RATING_APPROVED',
      entity: 'Rating',
      entityId: id,
      details: `Rating approved`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: rating });
};

export const rejectRating = async (req, res) => {
  const { id } = req.params;

  const rating = await prisma.rating.update({
    where: { id },
    data: { isApproved: false }
  });

  await prisma.activityLog.create({
    data: {
      action: 'RATING_REJECTED',
      entity: 'Rating',
      entityId: id,
      details: `Rating rejected`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: rating });
};

export const deleteRating = async (req, res) => {
  const { id } = req.params;

  await prisma.rating.delete({ where: { id } });

  await prisma.activityLog.create({
    data: {
      action: 'RATING_DELETED',
      entity: 'Rating',
      entityId: id,
      details: `Rating deleted`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', message: 'Rating deleted successfully' });
};

// Custom Request Management
export const getCustomRequests = async (req, res) => {
  const { status, priority, page = 1, limit = 20 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  let where = {};
  if (status) where.status = status;
  if (priority) where.priority = priority;

  const [requests, total] = await Promise.all([
    prisma.customRequest.findMany({
      where,
      skip,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' }
    }),
    prisma.customRequest.count({ where })
  ]);

  res.json({
    status: 'success',
    data: {
      requests,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};

export const updateCustomRequest = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const request = await prisma.customRequest.update({
    where: { id },
    data: updateData
  });

  await prisma.activityLog.create({
    data: {
      action: 'CUSTOM_REQUEST_UPDATED',
      entity: 'CustomRequest',
      entityId: id,
      details: `Custom request updated to status: ${request.status}`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: request });
};

export const deleteCustomRequest = async (req, res) => {
  const { id } = req.params;

  await prisma.customRequest.delete({ where: { id } });

  await prisma.activityLog.create({
    data: {
      action: 'CUSTOM_REQUEST_DELETED',
      entity: 'CustomRequest',
      entityId: id,
      details: `Custom request deleted`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', message: 'Custom request deleted successfully' });
};

// Settings Management
export const getSettings = async (req, res) => {
  const settings = await prisma.siteSettings.findMany({
    orderBy: { category: 'asc' }
  });

  res.json({ status: 'success', data: settings });
};

export const updateSetting = async (req, res) => {
  const { key } = req.params;
  const { value } = req.body;

  const setting = await prisma.siteSettings.upsert({
    where: { key },
    update: { value },
    create: {
      key,
      value,
      category: 'GENERAL'
    }
  });

  await prisma.activityLog.create({
    data: {
      action: 'SETTING_UPDATED',
      entity: 'SiteSettings',
      entityId: setting.id,
      details: `Setting "${key}" updated`,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    }
  });

  res.json({ status: 'success', data: setting });
};

// Activity Logs
export const getActivityLogs = async (req, res) => {
  const { page = 1, limit = 50 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [logs, total] = await Promise.all([
    prisma.activityLog.findMany({
      skip,
      take: parseInt(limit),
      orderBy: { timestamp: 'desc' }
    }),
    prisma.activityLog.count()
  ]);

  res.json({
    status: 'success',
    data: {
      logs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};

// Security Logs
export const getSecurityLogs = async (req, res) => {
  const { severity, page = 1, limit = 50 } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  let where = {};
  if (severity) where.severity = severity;

  const [logs, total] = await Promise.all([
    prisma.securityLog.findMany({
      where,
      skip,
      take: parseInt(limit),
      orderBy: { timestamp: 'desc' }
    }),
    prisma.securityLog.count({ where })
  ]);

  res.json({
    status: 'success',
    data: {
      logs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};
