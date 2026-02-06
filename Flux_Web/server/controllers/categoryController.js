import prisma from '../config/database.js';
import { AppError } from '../middleware/errorHandler.js';

export const getAllCategories = async (req, res) => {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    include: {
      subcategories: {
        where: { isActive: true },
        orderBy: { displayOrder: 'asc' }
      },
      _count: {
        select: { products: true }
      }
    },
    orderBy: { displayOrder: 'asc' }
  });

  res.json({
    status: 'success',
    data: categories
  });
};

export const getMainCategories = async (req, res) => {
  const categories = await prisma.category.findMany({
    where: { 
      isActive: true,
      parentId: null
    },
    include: {
      _count: {
        select: { 
          products: true,
          subcategories: true
        }
      }
    },
    orderBy: { displayOrder: 'asc' }
  });

  res.json({
    status: 'success',
    data: categories
  });
};

export const getCategoryBySlug = async (req, res) => {
  const { slug } = req.params;

  const category = await prisma.category.findUnique({
    where: { slug, isActive: true },
    include: {
      subcategories: {
        where: { isActive: true },
        orderBy: { displayOrder: 'asc' }
      },
      parent: true,
      _count: {
        select: { products: true }
      }
    }
  });

  if (!category) {
    throw new AppError('Category not found', 404);
  }

  res.json({
    status: 'success',
    data: category
  });
};

export const getSubcategories = async (req, res) => {
  const { slug } = req.params;

  const category = await prisma.category.findUnique({
    where: { slug, isActive: true }
  });

  if (!category) {
    throw new AppError('Category not found', 404);
  }

  const subcategories = await prisma.category.findMany({
    where: {
      parentId: category.id,
      isActive: true
    },
    include: {
      _count: {
        select: { products: true }
      }
    },
    orderBy: { displayOrder: 'asc' }
  });

  res.json({
    status: 'success',
    data: subcategories
  });
};
