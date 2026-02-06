import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import * as settingsController from '../controllers/settingsController.js';

const router = express.Router();

// Public routes
router.get('/public', asyncHandler(settingsController.getPublicSettings));
router.get('/contact', asyncHandler(settingsController.getContactSettings));

export default router;
