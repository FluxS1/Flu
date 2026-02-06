import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import * as reviewController from '../controllers/reviewController.js';

const router = express.Router();

// Public routes
router.get('/product/:productId', asyncHandler(reviewController.getProductReviews));
router.post('/', asyncHandler(reviewController.createReview));

export default router;
