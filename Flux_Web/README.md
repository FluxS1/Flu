# 🚀 Flux Store - Professional E-Commerce Platform

A complete, production-ready, full-stack e-commerce platform built with modern technologies. This is NOT a demo or mockup - it's a real, fully functional website suitable for production deployment.

![Tech Stack](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

### 🛍️ Store Features
- **Fully Responsive Design** - Optimized for mobile, tablet, desktop, and iPad
- **Dynamic Categories & Subcategories** - Unlimited hierarchical structure
- **Product Management** - Images, descriptions, features, pricing, discounts
- **Advanced Search** - Fast product search with filters
- **Featured Products** - Highlight your best offerings
- **Product Reviews & Ratings** - Customer feedback system with approval workflow
- **Custom Requests** - "Request According to Your Needs" functionality
- **Contact Integration** - Telegram and Instagram contact buttons

### 🔐 Admin Panel Features
- **Secure Access** - Hidden trigger + access code authentication
- **Dashboard** - Real-time statistics and quick actions
- **Category Management** - Add, edit, delete categories and subcategories
- **Product Management** - Full CRUD operations for products
- **Discount Management** - Create and manage promotional discounts
- **Review & Rating Approval** - Moderate customer feedback
- **Custom Request Management** - Track and respond to customer requests
- **Settings Management** - Configure site-wide settings
- **Activity Logs** - Monitor all system activities
- **Security Logs** - Track security events and failed access attempts

### 🎨 Premium UI/UX
- Modern gradient designs
- Smooth animations with Framer Motion
- Glass morphism effects
- Hover interactions and micro-animations
- Professional color scheme
- Epic background designs

### 🔒 Security Features
- JWT authentication for admin
- Rate limiting
- Helmet.js security headers
- Input validation
- SQL injection protection (Prisma ORM)
- Security event logging
- IP tracking

## 🏗️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Robust relational database
- **Prisma ORM** - Type-safe database client
- **JWT** - Secure authentication
- **Winston** - Professional logging
- **Helmet** - Security middleware

### Frontend
- **React 18** - UI library
- **Vite** - Fast build tool
- **React Router v6** - Client-side routing
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS
- **Zustand** - State management
- **Axios** - HTTP client
- **Lucide React** - Icon library

## 📁 Complete File Structure

\`\`\`
flux-store/
├── 📄 package.json                    # Root package configuration
├── 📄 .env.example                    # Environment variables template
├── 📄 .gitignore                      # Git ignore rules
├── 📄 README.md                       # This file
│
├── 📂 prisma/
│   ├── schema.prisma                  # Database schema definition
│   └── seed.js                        # Database seeding script
│
├── 📂 server/                         # Backend application
│   ├── index.js                       # Server entry point
│   │
│   ├── 📂 config/
│   │   └── database.js                # Database connection configuration
│   │
│   ├── 📂 controllers/                # Business logic controllers
│   │   ├── adminController.js         # Admin operations
│   │   ├── categoryController.js      # Category operations
│   │   ├── productController.js       # Product operations
│   │   ├── reviewController.js        # Review operations
│   │   ├── ratingController.js        # Rating operations
│   │   ├── customRequestController.js # Custom request operations
│   │   └── settingsController.js      # Settings operations
│   │
│   ├── 📂 routes/                     # API route definitions
│   │   ├── admin.js                   # Admin routes
│   │   ├── categories.js              # Category routes
│   │   ├── products.js                # Product routes
│   │   ├── reviews.js                 # Review routes
│   │   ├── ratings.js                 # Rating routes
│   │   ├── customRequests.js          # Custom request routes
│   │   └── settings.js                # Settings routes
│   │
│   ├── 📂 middleware/                 # Express middleware
│   │   ├── auth.js                    # Authentication middleware
│   │   ├── errorHandler.js            # Error handling
│   │   └── logger.js                  # Request logging
│   │
│   ├── 📂 utils/                      # Utility functions
│   │   └── logger.js                  # Winston logger configuration
│   │
│   └── 📂 logs/                       # Application logs (auto-generated)
│       ├── error.log                  # Error logs
│       └── combined.log               # All logs
│
├── 📂 client/                         # Frontend application
│   ├── 📄 package.json                # Client dependencies
│   ├── 📄 vite.config.js              # Vite configuration
│   ├── 📄 tailwind.config.js          # Tailwind CSS configuration
│   ├── 📄 postcss.config.js           # PostCSS configuration
│   ├── 📄 index.html                  # HTML entry point
│   │
│   └── 📂 src/
│       ├── main.jsx                   # React entry point
│       ├── App.jsx                    # Main App component
│       ├── index.css                  # Global styles
│       │
│       ├── 📂 pages/                  # Page components
│       │   ├── Home.jsx               # Homepage
│       │   ├── Products.jsx           # All products page
│       │   ├── ProductDetails.jsx     # Single product page
│       │   ├── Categories.jsx         # Categories page
│       │   ├── CategoryProducts.jsx   # Category products page
│       │   ├── Search.jsx             # Search results page
│       │   ├── CustomRequest.jsx      # Custom request form
│       │   ├── NotFound.jsx           # 404 page
│       │   │
│       │   └── 📂 Admin/              # Admin pages
│       │       └── AdminPanel.jsx     # Admin panel router
│       │
│       ├── 📂 components/             # Reusable components
│       │   │
│       │   ├── 📂 Layout/             # Layout components
│       │   │   ├── Layout.jsx         # Main layout wrapper
│       │   │   ├── Header.jsx         # Site header
│       │   │   └── Footer.jsx         # Site footer
│       │   │
│       │   ├── 📂 Products/           # Product components
│       │   │   ├── ProductCard.jsx    # Product card component
│       │   │   └── BuyModal.jsx       # Buy modal (Telegram/Instagram)
│       │   │
│       │   ├── 📂 Categories/         # Category components
│       │   │   └── CategoryCard.jsx   # Category card component
│       │   │
│       │   └── 📂 Admin/              # Admin components
│       │       ├── AdminLayout.jsx    # Admin layout
│       │       ├── AdminTrigger.jsx   # Hidden access trigger
│       │       ├── Dashboard.jsx      # Admin dashboard
│       │       ├── Categories.jsx     # Category management
│       │       ├── Products.jsx       # Product management
│       │       ├── Discounts.jsx      # Discount management
│       │       ├── Reviews.jsx        # Review management
│       │       ├── Ratings.jsx        # Rating management
│       │       ├── CustomRequests.jsx # Request management
│       │       ├── Settings.jsx       # Settings management
│       │       ├── ActivityLogs.jsx   # Activity logs
│       │       └── SecurityLogs.jsx   # Security logs
│       │
│       ├── 📂 store/                  # State management
│       │   └── useStore.js            # Zustand stores
│       │
│       └── 📂 utils/                  # Utility functions
│           └── api.js                 # API client & endpoints
│
├── 📂 docs/                           # Documentation
│   ├── DATABASE_ERD.md                # Database schema documentation
│   ├── DATABASE_ERD.svg               # Visual ERD diagram
│   ├── DEPLOYMENT.md                  # Deployment guide
│   └── ADMIN_DISABLE.md               # Admin panel removal guide
│
└── 📂 scripts/                        # Utility scripts
    └── generate-erd.js                # ERD generation script
\`\`\`

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

### 1. Clone & Install

\`\`\`bash
# Clone the repository
git clone <your-repo-url>
cd flux-store

# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..
\`\`\`

### 2. Database Setup

\`\`\`bash
# Create PostgreSQL database
createdb fluxstore

# Copy environment variables
cp .env.example .env

# Edit .env file with your database credentials
# DATABASE_URL="postgresql://username:password@localhost:5432/fluxstore"
\`\`\`

### 3. Initialize Database

\`\`\`bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed sample data (optional)
node prisma/seed.js
\`\`\`

### 4. Start Development

\`\`\`bash
# Start both backend and frontend
npm run dev

# Or start separately:
# Backend: npm run server
# Frontend: npm run client
\`\`\`

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🔐 Admin Access

The admin panel has a **hidden trigger** located at the **bottom-left corner** of the website.

### Activation Methods:
1. **Single Click** - Click the bottom-left corner
2. **Triple Click** - Click three times quickly
3. **Long Press** - Press and hold for 1 second (mobile)
4. **Hover** - Hover mouse for 2 seconds (desktop)

### Default Access Code:
\`\`\`
okjwsd777@
\`\`\`

**⚠️ IMPORTANT**: Change this in production via `.env` file:
\`\`\`
ADMIN_ACCESS_CODE=your-secure-code
\`\`\`

## 📞 Contact Configuration

Update contact links in `.env`:
\`\`\`env
TELEGRAM_CONTACT=https://t.me/Flux_s
INSTAGRAM_CONTACT=https://instagram.com/flux__store
\`\`\`

## 🎨 Customization

### Brand Colors
Edit `client/tailwind.config.js`:
\`\`\`javascript
colors: {
  primary: { /* Your brand color */ },
  accent: { /* Your accent color */ }
}
\`\`\`

### Site Name
Edit `.env`:
\`\`\`env
SITE_NAME=Your Store Name
\`\`\`

## 🌐 Production Deployment

See detailed deployment guide: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

### Quick Deploy Steps:

1. **Build the frontend**:
\`\`\`bash
cd client && npm run build
\`\`\`

2. **Set environment to production**:
\`\`\`bash
export NODE_ENV=production
\`\`\`

3. **Start the server**:
\`\`\`bash
npm start
\`\`\`

### Recommended Hosting:
- **Backend**: VPS (DigitalOcean, AWS, Linode), Railway, Render
- **Database**: Managed PostgreSQL (Supabase, Neon, AWS RDS)
- **Frontend CDN**: Cloudflare, Vercel (optional separation)

## 🔧 API Endpoints

### Public Endpoints
- `GET /api/categories` - Get all categories
- `GET /api/products` - Get all products
- `GET /api/products/:slug` - Get product details
- `POST /api/custom-requests` - Submit custom request
- `POST /api/reviews` - Submit review
- `POST /api/ratings` - Submit rating

### Admin Endpoints (Protected)
- `POST /api/admin/auth/verify` - Verify access code
- `GET /api/admin/dashboard/stats` - Get dashboard statistics
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- *(Similar CRUD for categories, discounts, reviews, etc.)*

## 📊 Database Schema

See complete ERD: [docs/DATABASE_ERD.md](docs/DATABASE_ERD.md)

### Main Entities:
- **Category** - Hierarchical product categories
- **Product** - Store products
- **Discount** - Promotional discounts
- **Rating** - Product ratings (1-5 stars)
- **Review** - Detailed product reviews
- **CustomRequest** - Custom solution requests
- **SiteSettings** - Global configuration
- **AdminCredentials** - Admin authentication
- **ActivityLog** - System activity tracking
- **SecurityLog** - Security event monitoring

## 🛡️ Security Features

- JWT-based admin authentication
- Rate limiting (100 requests per 15 minutes)
- Helmet.js security headers
- CORS configuration
- Input validation
- SQL injection protection (Prisma)
- XSS protection
- Security event logging
- Failed login attempt tracking

## 🎯 Key Features Explained

### Dynamic Categories
- Unlimited hierarchical structure
- Parent categories and subcategories
- Easy management from admin panel
- No hardcoded category names

### Product Display
- Product cards show key features
- Click card to view full details
- No separate "Details" button needed
- Rich product pages with images, features, reviews

### Payment System
- Direct contact via Telegram/Instagram
- No online payment gateway
- Buy button opens contact modal
- Professional contact workflow

### Custom Requests
- "Request According to Your Needs" page
- Collect customer requirements
- Track request status in admin panel
- Email and social media contact collection

## 📱 Responsive Design

Fully optimized for:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1280px+)
- 📱 iPad Pro (1024px+)

## 🚫 Disabling Admin Panel

See complete guide: [docs/ADMIN_DISABLE.md](docs/ADMIN_DISABLE.md)

Quick disable:
1. Remove admin trigger component
2. Remove admin routes
3. Delete admin API endpoints
4. Remove admin middleware

## 📝 License

This project is proprietary software created for Flux Store.

## 🤝 Support

For technical support, contact:
- **Telegram**: https://t.me/Flux_s
- **Instagram**: https://instagram.com/flux__store

## 🎉 Credits

Built with modern web technologies and best practices.

---

**Made with ❤️ for Flux Store © 2026**
