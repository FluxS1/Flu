import express from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import { verifyAdminAccess } from '../middleware/auth.js';
import * as adminController from '../controllers/adminController.js';

const router = express.Router();

// Authentication
router.post('/auth/verify', asyncHandler(adminController.verifyAccessCode));

// Protected routes - require authentication
router.use(verifyAdminAccess);

// Dashboard
router.get('/dashboard/stats', asyncHandler(adminController.getDashboardStats));

// Category management
router.get('/categories', asyncHandler(adminController.getAdminCategories));
router.post('/categories', asyncHandler(adminController.createCategory));
router.put('/categories/:id', asyncHandler(adminController.updateCategory));
router.delete('/categories/:id', asyncHandler(adminController.deleteCategory));

// Product management
router.get('/products', asyncHandler(adminController.getAdminProducts));
router.post('/products', asyncHandler(adminController.createProduct));
router.put('/products/:id', asyncHandler(adminController.updateProduct));
router.delete('/products/:id', asyncHandler(adminController.deleteProduct));

// Discount management
router.get('/discounts', asyncHandler(adminController.getDiscounts));
router.post('/discounts', asyncHandler(adminController.createDiscount));
router.put('/discounts/:id', asyncHandler(adminController.updateDiscount));
router.delete('/discounts/:id', asyncHandler(adminController.deleteDiscount));

// Review management
router.get('/reviews', asyncHandler(adminController.getReviews));
router.put('/reviews/:id/approve', asyncHandler(adminController.approveReview));
router.put('/reviews/:id/reject', asyncHandler(adminController.rejectReview));
router.delete('/reviews/:id', asyncHandler(adminController.deleteReview));

// Rating management
router.get('/ratings', asyncHandler(adminController.getRatings));
router.put('/ratings/:id/approve', asyncHandler(adminController.approveRating));
router.put('/ratings/:id/reject', asyncHandler(adminController.rejectRating));
router.delete('/ratings/:id', asyncHandler(adminController.deleteRating));

// Custom request management
router.get('/custom-requests', asyncHandler(adminController.getCustomRequests));
router.put('/custom-requests/:id', asyncHandler(adminController.updateCustomRequest));
router.delete('/custom-requests/:id', asyncHandler(adminController.deleteCustomRequest));

// Settings management
router.get('/settings', asyncHandler(adminController.getSettings));
router.put('/settings/:key', asyncHandler(adminController.updateSetting));

// Activity logs
router.get('/logs/activity', asyncHandler(adminController.getActivityLogs));

// Security logs
router.get('/logs/security', asyncHandler(adminController.getSecurityLogs));

export default router;
