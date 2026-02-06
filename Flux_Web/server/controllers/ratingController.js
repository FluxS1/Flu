import prisma from '../config/database.js';
import { AppError } from '../middleware/errorHandler.js';

export const getAverageRating = async (req, res) => {
  const { productId } = req.params;

  const ratings = await prisma.rating.aggregate({
    where: {
      productId,
      isApproved: true
    },
    _avg: {
      rating: true
    },
    _count: true
  });

  // Get rating distribution
  const distribution = await prisma.rating.groupBy({
    by: ['rating'],
    where: {
      productId,
      isApproved: true
    },
    _count: true
  });

  res.json({
    status: 'success',
    data: {
      average: ratings._avg.rating || 0,
      count: ratings._count,
      distribution: distribution.reduce((acc, item) => {
        acc[item.rating] = item._count;
        return acc;
      }, {})
    }
  });
};

export const createRating = async (req, res) => {
  const { productId, customerName, customerEmail, rating } = req.body;

  // Validation
  if (!productId || !customerName || !customerEmail || !rating) {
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

  // Create rating
  const newRating = await prisma.rating.create({
    data: {
      productId,
      customerName,
      customerEmail,
      rating,
      isApproved: false
    }
  });

  // Log activity
  await prisma.activityLog.create({
    data: {
      action: 'RATING_CREATED',
      entity: 'Rating',
      entityId: newRating.id,
      details: `New rating (${rating}/5) submitted for product ${product.name}`,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    }
  });

  res.status(201).json({
    status: 'success',
    message: 'Rating submitted successfully. It will be published after approval.',
    data: newRating
  });
};
