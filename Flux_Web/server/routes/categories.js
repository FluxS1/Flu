import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import * as categoryController from '../controllers/categoryController.js';

const router = express.Router();

// Public routes
router.get('/', asyncHandler(categoryController.getAllCategories));
router.get('/main', asyncHandler(categoryController.getMainCategories));
router.get('/:slug', asyncHandler(categoryController.getCategoryBySlug));
router.get('/:slug/subcategories', asyncHandler(categoryController.getSubcategories));

export default router;
