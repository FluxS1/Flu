# 📁 Complete File Structure and Explanation

Detailed explanation of every file and folder in the Flux Store project.

## 📊 Project Overview

\`\`\`
Total Files: 60+
Total Lines of Code: ~15,000+
Languages: JavaScript (JSX), CSS, SQL, Markdown
\`\`\`

## 🗂️ Root Level Files

### `package.json`
**Purpose**: Root package configuration and scripts  
**Contains**: 
- Project metadata
- Backend dependencies (Express, Prisma, etc.)
- Scripts for development and production
- Concurrent script runner setup

**Key Scripts**:
- `npm run dev` - Start both frontend and backend
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run build` - Build frontend for production
- `npm start` - Start production server

### `.env.example`
**Purpose**: Environment variables template  
**Contains**: Database URL, ports, secrets, contact URLs  
**Usage**: Copy to `.env` and fill with actual values

### `.gitignore`
**Purpose**: Specify files Git should ignore  
**Ignores**: node_modules, .env, logs, build files, system files

### `README.md`
**Purpose**: Main project documentation  
**Contains**: Setup instructions, features, tech stack, API docs

## 📂 `/prisma` - Database Configuration

### `schema.prisma`
**Purpose**: Database schema definition  
**Contains**: All data models, relationships, indexes  
**Models**: Category, Product, Discount, Rating, Review, CustomRequest, SiteSettings, ActivityLog, SecurityLog, AdminCredentials

**Why it exists**: Prisma ORM uses this to generate type-safe database client

### `seed.js`
**Purpose**: Populate database with initial data  
**Contains**: Sample categories, products, settings, admin credentials  
**Usage**: `node prisma/seed.js`

**Why it exists**: Provides demo data for testing and initial setup

## 📂 `/server` - Backend Application

### `index.js`
**Purpose**: Main server entry point  
**Contains**: Express app setup, middleware, route mounting, error handling  
**Responsibilities**:
- Initialize Express server
- Configure security (Helmet, CORS, Rate Limiting)
- Mount API routes
- Serve static frontend in production
- Error handling

### 📂 `/server/config`

#### `database.js`
**Purpose**: Database connection configuration  
**Contains**: Prisma client initialization, connection testing, logging  
**Why separate**: Centralized database setup used across controllers

### 📂 `/server/controllers`

Controllers contain business logic for API endpoints.

#### `adminController.js`
**Purpose**: Admin panel operations  
**Functions**:
- `verifyAccessCode` - Authenticate admin
- `getDashboardStats` - Get dashboard statistics
- `getAdminCategories` - Get all categories for admin
- `createCategory` - Create new category
- `updateCategory` - Update existing category
- `deleteCategory` - Delete category
- Similar CRUD for products, discounts, reviews, ratings
- Log management functions

**Why it exists**: Separates admin logic from public API logic

#### `categoryController.js`
**Purpose**: Public category operations  
**Functions**:
- `getAllCategories` - Get all active categories with subcategories
- `getMainCategories` - Get only parent categories
- `getCategoryBySlug` - Get single category details
- `getSubcategories` - Get subcategories of a category

#### `productController.js`
**Purpose**: Product operations  
**Functions**:
- `getAllProducts` - Get products with pagination and filters
- `getFeaturedProducts` - Get featured products
- `searchProducts` - Search products by query
- `getProductBySlug` - Get single product with reviews
- `incrementViewCount` - Track product views

**Why separate from categories**: Products have complex logic (ratings, reviews, discounts)

#### `reviewController.js`
**Purpose**: Review management  
**Functions**:
- `getProductReviews` - Get approved reviews for a product
- `createReview` - Submit new review (requires approval)

#### `ratingController.js`
**Purpose**: Rating management  
**Functions**:
- `getAverageRating` - Calculate product rating stats
- `createRating` - Submit new rating

#### `customRequestController.js`
**Purpose**: Custom request handling  
**Functions**:
- `createCustomRequest` - Submit custom solution request

#### `settingsController.js`
**Purpose**: Site settings management  
**Functions**:
- `getPublicSettings` - Get public settings
- `getContactSettings` - Get contact URLs

### 📂 `/server/routes`

Routes define API endpoints and link them to controllers.

#### Pattern: Each route file exports an Express Router

**Files**:
- `admin.js` - All admin endpoints (protected)
- `categories.js` - Category endpoints
- `products.js` - Product endpoints
- `reviews.js` - Review endpoints
- `ratings.js` - Rating endpoints
- `customRequests.js` - Custom request endpoints
- `settings.js` - Settings endpoints

**Why separate**: Organizes endpoints by feature, easy to maintain

### 📂 `/server/middleware`

Middleware functions process requests before reaching controllers.

#### `auth.js`
**Purpose**: Authentication middleware  
**Contains**:
- `verifyAdminAccess` - Check JWT token validity
- `logSecurityEvent` - Log security events

**Why it exists**: Protects admin routes, tracks access attempts

#### `errorHandler.js`
**Purpose**: Centralized error handling  
**Contains**:
- `AppError` class - Custom error with status codes
- `errorHandler` - Express error handling middleware
- `asyncHandler` - Wrap async functions for error catching

**Why it exists**: Consistent error responses, prevents server crashes

#### `logger.js`
**Purpose**: HTTP request logging  
**Contains**: `requestLogger` - Logs all requests with timing

### 📂 `/server/utils`

#### `logger.js`
**Purpose**: Winston logger configuration  
**Contains**: Log levels, file transports, console formatting  
**Why it exists**: Professional logging to files, helps debugging

### 📂 `/server/logs`
**Purpose**: Store application logs (auto-created)  
**Files**: `error.log`, `combined.log`

## 📂 `/client` - Frontend Application

### Root Level Files

#### `package.json`
**Purpose**: Frontend dependencies and scripts  
**Contains**: React, Vite, Tailwind, Framer Motion, etc.

#### `vite.config.js`
**Purpose**: Vite build tool configuration  
**Contains**: React plugin, dev server, proxy, build options

#### `tailwind.config.js`
**Purpose**: Tailwind CSS customization  
**Contains**: Custom colors, fonts, animations, themes

#### `postcss.config.js`
**Purpose**: PostCSS configuration for Tailwind

#### `index.html`
**Purpose**: HTML entry point  
**Contains**: Root div, script tag, meta tags, fonts

### 📂 `/client/src`

#### `main.jsx`
**Purpose**: React application entry point  
**Contains**: React render, Router wrapper, Toast provider

#### `App.jsx`
**Purpose**: Main application component  
**Contains**: Route definitions, admin trigger

#### `index.css`
**Purpose**: Global styles and Tailwind directives  
**Contains**: Custom CSS classes, animations, utilities

### 📂 `/client/src/pages`

Page components represent different routes.

#### `Home.jsx`
**Purpose**: Homepage  
**Features**: Hero section, featured products, categories, CTA

#### `Products.jsx`
**Purpose**: All products page  
**Features**: Product grid, filters, sorting, pagination

#### `ProductDetails.jsx`
**Purpose**: Single product view  
**Features**: Image gallery, full description, features, reviews, buy button

#### `Categories.jsx`
**Purpose**: All categories page  
**Features**: Category grid with counts

#### `CategoryProducts.jsx`
**Purpose**: Products in a specific category  
**Features**: Breadcrumb, subcategories, product grid

#### `Search.jsx`
**Purpose**: Search results page  
**Features**: Search query display, results grid

#### `CustomRequest.jsx`
**Purpose**: Custom solution request form  
**Features**: Form fields, validation, submission

#### `NotFound.jsx`
**Purpose**: 404 error page  
**Features**: Animated 404, navigation buttons

### 📂 `/client/src/pages/Admin`

#### `AdminPanel.jsx`
**Purpose**: Admin route handler  
**Contains**: Protected routes, authentication check

### 📂 `/client/src/components/Layout`

#### `Layout.jsx`
**Purpose**: Main layout wrapper  
**Contains**: Header, main content area, footer

#### `Header.jsx`
**Purpose**: Site navigation header  
**Features**: Logo, menu, search bar, categories dropdown, mobile menu

**Why it's complex**: Handles responsive design, dropdown menus, search

#### `Footer.jsx`
**Purpose**: Site footer  
**Contains**: Branding, links, social media, copyright

### 📂 `/client/src/components/Products`

#### `ProductCard.jsx`
**Purpose**: Reusable product card  
**Features**: Image, name, price, rating, discount badge  
**Used in**: Home, Products, CategoryProducts, Search

**Why reusable**: Same design needed in multiple places

#### `BuyModal.jsx`
**Purpose**: Contact modal when clicking "Buy"  
**Features**: Telegram and Instagram buttons  
**Why it exists**: Payment through direct contact requirement

### 📂 `/client/src/components/Categories`

#### `CategoryCard.jsx`
**Purpose**: Reusable category card  
**Features**: Icon, name, description, product count  
**Used in**: Home, Categories pages

### 📂 `/client/src/components/Admin`

Admin panel components.

#### `AdminLayout.jsx`
**Purpose**: Admin panel layout  
**Features**: Sidebar navigation, header, logout

#### `AdminTrigger.jsx`
**Purpose**: Hidden admin access trigger  
**Features**: Multiple activation methods (click, hover, long press)  
**Location**: Bottom-left corner (invisible)

**Why complex**: Supports all activation methods from requirements

#### `Dashboard.jsx`
**Purpose**: Admin dashboard  
**Features**: Statistics cards, quick actions

#### `Categories.jsx`
**Purpose**: Category management  
**Features**: List, add, edit, delete categories

#### `Products.jsx`
**Purpose**: Product management  
**Features**: Product list, CRUD operations

#### `Discounts.jsx`, `Reviews.jsx`, `Ratings.jsx`
**Purpose**: Manage respective entities

#### `CustomRequests.jsx`
**Purpose**: View and manage custom requests  
**Features**: Status updates, priority management

#### `Settings.jsx`
**Purpose**: Site settings  
**Features**: Contact URLs, general settings

#### `ActivityLogs.jsx`, `SecurityLogs.jsx`
**Purpose**: View system and security logs

### 📂 `/client/src/store`

#### `useStore.js`
**Purpose**: Global state management with Zustand  
**Contains**:
- `useAdminStore` - Admin authentication state
- `useCartStore` - Shopping cart (future use)
- `useUIStore` - UI state (mobile menu, search)

**Why Zustand**: Lightweight, simple, no boilerplate

### 📂 `/client/src/utils`

#### `api.js`
**Purpose**: API client and endpoints  
**Contains**:
- Axios instance with interceptors
- `publicAPI` - Public endpoints
- `adminAPI` - Protected endpoints

**Why centralized**: Single source of truth for API calls, easy to update

## 📂 `/docs` - Documentation

#### `DATABASE_ERD.md`
**Purpose**: Database schema documentation  
**Contains**: Mermaid diagram, relationships, indexes

#### `DATABASE_ERD.svg`
**Purpose**: Visual database diagram

#### `DEPLOYMENT.md`
**Purpose**: Production deployment guide  
**Contains**: Step-by-step deployment instructions

#### `ADMIN_DISABLE.md`
**Purpose**: Guide to remove admin panel

#### `FILE_STRUCTURE.md`
**Purpose**: This file - explains all files

## 📂 `/scripts`

#### `generate-erd.js`
**Purpose**: Generate ERD documentation and diagram  
**Usage**: `node scripts/generate-erd.js`

## 🔗 How Files Connect

### Request Flow Example: View Product

1. User clicks product → `ProductCard.jsx`
2. Navigates to `/product/:slug` → `ProductDetails.jsx`
3. Component calls `publicAPI.getProductBySlug()` → `api.js`
4. API request to `/api/products/:slug` → `server/index.js`
5. Routes to `productRoutes` → `server/routes/products.js`
6. Calls controller → `server/controllers/productController.js`
7. Controller queries database → `prisma` (database.js)
8. Returns data → Back through chain
9. Component receives data → Renders product

### Admin Access Flow

1. User triggers admin → `AdminTrigger.jsx` (bottom-left)
2. Shows access code modal
3. User enters code → `adminAPI.verifyAccessCode()` → `api.js`
4. Request to `/api/admin/auth/verify` → `admin.js` route
5. Controller validates code → `adminController.js`
6. Generates JWT token → Returns to frontend
7. Token stored in localStorage
8. User redirected to `/admin` → `AdminPanel.jsx`
9. All admin requests include token → `auth.js` middleware validates

## 🎯 Design Principles

### Separation of Concerns
- Routes define endpoints
- Controllers handle logic
- Components handle UI
- Utilities handle reusable functions

### Modularity
- Each feature in its own file
- Reusable components
- Easy to add/remove features

### Security Layers
- Middleware checks authentication
- Controllers validate data
- Prisma prevents SQL injection
- Helmet adds security headers

### Performance
- Lazy loading (React.lazy possible)
- Pagination for large lists
- Image optimization possible
- Database indexes on frequent queries

---

This structure supports a production-ready e-commerce platform with easy maintenance and scalability.
