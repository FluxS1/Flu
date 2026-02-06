import prisma from '../config/database.js';
import { AppError } from '../middleware/errorHandler.js';

export const getProductReviews = async (req, res) => {
  const { productId } = req.params;
  const { page = 1, limit = 10 } = req.query;

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const take = parseInt(limit);

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where: {
        productId,
        isApproved: true
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take
    }),
    prisma.review.count({
      where: {
        productId,
        isApproved: true
      }
    })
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

export const createReview = async (req, res) => {
  const { productId, customerName, customerEmail, title, content, rating } = req.body;

  // Validation
  if (!productId || !customerName || !customerEmail || !content || !rating) {
    throw new AppError('All fields are required', 400);
  }

  if (rating < 1 || rating > 5) {
    throw new AppError('Rating must be between 1 and 5', 400);
  }

  // Check if product exists
  const product = await prisma.product.findUnique({
    where: { id: productId }
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  // Create review
  const review = await prisma.review.create({
    data: {
      productId,
      customerName,
      customerEmail,
      title,
      content,
      rating,
      isApproved: false
    }
  });

  // Log activity
  await prisma.activityLog.create({
    data: {
      action: 'REVIEW_CREATED',
      entity: 'Review',
      entityId: review.id,
      details: `New review submitted for product ${product.name}`,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    }
  });

  res.status(201).json({
    status: 'success',
    message: 'Review submitted successfully. It will be published after approval.',
    data: review
  });
};
