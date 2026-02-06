import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import * as productController from '../controllers/productController.js';

const router = express.Router();

// Public routes
router.get('/', asyncHandler(productController.getAllProducts));
router.get('/featured', asyncHandler(productController.getFeaturedProducts));
router.get('/search', asyncHandler(productController.searchProducts));
router.get('/:slug', asyncHandler(productController.getProductBySlug));
router.post('/:id/view', asyncHandler(productController.incrementViewCount));

export default router;
