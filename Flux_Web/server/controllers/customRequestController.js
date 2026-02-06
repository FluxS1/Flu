import prisma from '../config/database.js';
import { AppError } from '../middleware/errorHandler.js';

export const createCustomRequest = async (req, res) => {
  const { customerName, customerEmail, telegram, instagram, subject, description } = req.body;

  // Validation
  if (!customerName || !customerEmail || !subject || !description) {
    throw new AppError('Name, email, subject, and description are required', 400);
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(customerEmail)) {
    throw new AppError('Invalid email format', 400);
  }

  // Create custom request
  const customRequest = await prisma.customRequest.create({
    data: {
      customerName,
      customerEmail,
      telegram,
      instagram,
      subject,
      description,
      status: 'PENDING',
      priority: 'NORMAL'
    }
  });

  // Log activity
  await prisma.activityLog.create({
    data: {
      action: 'CUSTOM_REQUEST_CREATED',
      entity: 'CustomRequest',
      entityId: customRequest.id,
      details: `New custom request: ${subject}`,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    }
  });

  res.status(201).json({
    status: 'success',
    message: 'Your request has been submitted successfully. We will contact you soon.',
    data: customRequest
  });
};
