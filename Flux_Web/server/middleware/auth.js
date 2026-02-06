import jwt from 'jsonwebtoken';
import { AppError } from './errorHandler.js';
import prisma from '../config/database.js';
import { logger } from '../utils/logger.js';

export const verifyAdminAccess = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new AppError('Access denied. No token provided.', 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Verify admin credentials are still active
    const adminCredentials = await prisma.adminCredentials.findUnique({
      where: { accessCode: decoded.accessCode, isActive: true }
    });

    if (!adminCredentials) {
      throw new AppError('Invalid or expired access token.', 401);
    }

    // Log security event
    await prisma.securityLog.create({
      data: {
        event: 'ADMIN_ACCESS',
        severity: 'INFO',
        ipAddress: req.ip || req.connection.remoteAddress,
        userAgent: req.get('user-agent'),
        details: `Admin accessed: ${req.method} ${req.originalUrl}`
      }
    });

    req.admin = decoded;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      await prisma.securityLog.create({
        data: {
          event: 'INVALID_ADMIN_TOKEN',
          severity: 'WARNING',
          ipAddress: req.ip || req.connection.remoteAddress,
          userAgent: req.get('user-agent'),
          details: error.message
        }
      });
      return next(new AppError('Invalid token.', 401));
    }
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Token expired.', 401));
    }
    next(error);
  }
};

export const logSecurityEvent = async (event, severity, req, details = '') => {
  try {
    await prisma.securityLog.create({
      data: {
        event,
        severity,
        ipAddress: req.ip || req.connection.remoteAddress,
        userAgent: req.get('user-agent'),
        details
      }
    });
  } catch (error) {
    logger.error('Failed to log security event:', error);
  }
};
