import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import * as customRequestController from '../controllers/customRequestController.js';

const router = express.Router();

// Public routes
router.post('/', asyncHandler(customRequestController.createCustomRequest));

export default router;
