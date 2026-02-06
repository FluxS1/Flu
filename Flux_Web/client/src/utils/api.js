import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/';
      }
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// Public API
export const publicAPI = {
  // Categories
  getCategories: () => api.get('/categories'),
  getMainCategories: () => api.get('/categories/main'),
  getCategoryBySlug: (slug) => api.get(`/categories/${slug}`),
  getSubcategories: (slug) => api.get(`/categories/${slug}/subcategories`),

  // Products
  getProducts: (params) => api.get('/products', { params }),
  getFeaturedProducts: (limit) => api.get('/products/featured', { params: { limit } }),
  getProductBySlug: (slug) => api.get(`/products/${slug}`),
  searchProducts: (query, page) => api.get('/products/search', { params: { q: query, page } }),
  incrementViewCount: (id) => api.post(`/products/${id}/view`),

  // Reviews
  getProductReviews: (productId, page) => api.get(`/reviews/product/${productId}`, { params: { page } }),
  createReview: (data) => api.post('/reviews', data),

  // Ratings
  getAverageRating: (productId) => api.get(`/ratings/product/${productId}/average`),
  createRating: (data) => api.post('/ratings', data),

  // Custom Requests
  createCustomRequest: (data) => api.post('/custom-requests', data),

  // Settings
  getPublicSettings: () => api.get('/settings/public'),
  getContactSettings: () => api.get('/settings/contact'),
};

// Admin API
export const adminAPI = {
  // Auth
  verifyAccessCode: (accessCode) => api.post('/admin/auth/verify', { accessCode }),

  // Dashboard
  getDashboardStats: () => api.get('/admin/dashboard/stats'),

  // Categories
  getAdminCategories: () => api.get('/admin/categories'),
  createCategory: (data) => api.post('/admin/categories', data),
  updateCategory: (id, data) => api.put(`/admin/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`),

  // Products
  getAdminProducts: (params) => api.get('/admin/products', { params }),
  createProduct: (data) => api.post('/admin/products', data),
  updateProduct: (id, data) => api.put(`/admin/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/admin/products/${id}`),

  // Discounts
  getDiscounts: () => api.get('/admin/discounts'),
  createDiscount: (data) => api.post('/admin/discounts', data),
  updateDiscount: (id, data) => api.put(`/admin/discounts/${id}`, data),
  deleteDiscount: (id) => api.delete(`/admin/discounts/${id}`),

  // Reviews
  getReviews: (params) => api.get('/admin/reviews', { params }),
  approveReview: (id) => api.put(`/admin/reviews/${id}/approve`),
  rejectReview: (id) => api.put(`/admin/reviews/${id}/reject`),
  deleteReview: (id) => api.delete(`/admin/reviews/${id}`),

  // Ratings
  getRatings: (params) => api.get('/admin/ratings', { params }),
  approveRating: (id) => api.put(`/admin/ratings/${id}/approve`),
  rejectRating: (id) => api.put(`/admin/ratings/${id}/reject`),
  deleteRating: (id) => api.delete(`/admin/ratings/${id}`),

  // Custom Requests
  getCustomRequests: (params) => api.get('/admin/custom-requests', { params }),
  updateCustomRequest: (id, data) => api.put(`/admin/custom-requests/${id}`, data),
  deleteCustomRequest: (id) => api.delete(`/admin/custom-requests/${id}`),

  // Settings
  getSettings: () => api.get('/admin/settings'),
  updateSetting: (key, value) => api.put(`/admin/settings/${key}`, { value }),

  // Logs
  getActivityLogs: (params) => api.get('/admin/logs/activity', { params }),
  getSecurityLogs: (params) => api.get('/admin/logs/security', { params }),
};

export default api;
