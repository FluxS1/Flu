import prisma from '../config/database.js';
import { AppError } from '../middleware/errorHandler.js';

export const getAllProducts = async (req, res) => {
  const { 
    categoryId, 
    categorySlug, 
    page = 1, 
    limit = 12, 
    sortBy = 'createdAt',
    order = 'desc'
  } = req.query;

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const take = parseInt(limit);

  let where = { isActive: true };

  if (categoryId) {
    where.categoryId = categoryId;
  } else if (categorySlug) {
    const category = await prisma.category.findUnique({
      where: { slug: categorySlug }
    });
    if (category) {
      where.categoryId = category.id;
    }
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: true,
        discount: {
          where: { isActive: true }
        },
        _count: {
          select: { 
            ratings: { where: { isApproved: true } },
            reviews: { where: { isApproved: true } }
          }
        }
      },
      skip,
      take,
      orderBy: { [sortBy]: order }
    }),
    prisma.product.count({ where })
  ]);

  // Calculate average rating for each product
  const productsWithRatings = await Promise.all(
    products.map(async (product) => {
      const ratings = await prisma.rating.aggregate({
        where: { 
          productId: product.id,
          isApproved: true
        },
        _avg: { rating: true },
        _count: true
      });

      return {
        ...product,
        averageRating: ratings._avg.rating || 0,
        ratingsCount: ratings._count
      };
    })
  );

  res.json({
    status: 'success',
    data: {
      products: productsWithRatings,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    }
  });
};

export const getFeaturedProducts = async (req, res) => {
  const { limit = 8 } = req.query;

  const products = await prisma.product.findMany({
    where: { 
      isActive: true,
      isFeatured: true
    },
    include: {
      category: true,
      discount: {
        where: { isActive: true }
      }
    },
    take: parseInt(limit),
    orderBy: { createdAt: 'desc' }
  });

  // Calculate average rating for each product
  const productsWithRatings = await Promise.all(
    products.map(async (product) => {
      const ratings = await prisma.rating.aggregate({
        where: { 
          productId: product.id,
          isApproved: true
        },
        _avg: { rating: true },
        _count: true
      });

      return {
        ...product,
        averageRating: ratings._avg.rating || 0,
        ratingsCount: ratings._count
      };
    })
  );

  res.json({
    status: 'success',
    data: productsWithRatings
  });
};

export const searchProducts = async (req, res) => {
  const { q, page = 1, limit = 12 } = req.query;

  if (!q || q.trim().length < 2) {
    throw new AppError('Search query must be at least 2 characters', 400);
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const take = parseInt(limit);

  const searchQuery = q.trim();

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: searchQuery, mode: 'insensitive' } },
          { shortDescription: { contains: searchQuery, mode: 'insensitive' } },
          { fullDescription: { contains: searchQuery, mode: 'insensitive' } },
          { tags: { has: searchQuery } }
        ]
      },
      include: {
        category: true,
        discount: {
          where: { isActive: true }
        }
      },
      skip,
      take
    }),
    prisma.product.count({
      where: {
        isActive: true,
        OR: [
          { name: { contains: searchQuery, mode: 'insensitive' } },
          { shortDescription: { contains: searchQuery, mode: 'insensitive' } },
          { fullDescription: { contains: searchQuery, mode: 'insensitive' } },
          { tags: { has: searchQuery } }
        ]
      }
    })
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

export const getProductBySlug = async (req, res) => {
  const { slug } = req.params;

  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      category: {
        include: {
          parent: true
        }
      },
      discount: {
        where: { isActive: true }
      },
      reviews: {
        where: { isApproved: true },
        orderBy: { createdAt: 'desc' },
        take: 10
      }
    }
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  // Get average rating
  const ratings = await prisma.rating.aggregate({
    where: { 
      productId: product.id,
      isApproved: true
    },
    _avg: { rating: true },
    _count: true
  });

  res.json({
    status: 'success',
    data: {
      ...product,
      averageRating: ratings._avg.rating || 0,
      ratingsCount: ratings._count
    }
  });
};

export const incrementViewCount = async (req, res) => {
  const { id } = req.params;

  await prisma.product.update({
    where: { id },
    data: {
      viewCount: { increment: 1 }
    }
  });

  res.json({
    status: 'success',
    message: 'View count updated'
  });
};
