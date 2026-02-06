import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import * as ratingController from '../controllers/ratingController.js';

const router = express.Router();

// Public routes
router.get('/product/:productId/average', asyncHandler(ratingController.getAverageRating));
router.post('/', asyncHandler(ratingController.createRating));

export default router;
