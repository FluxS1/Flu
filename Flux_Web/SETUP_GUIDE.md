# 🚀 Quick Setup Guide - Flux Store

Get Flux Store running in 5 minutes!

## ✅ Prerequisites

Before you start, make sure you have:
- ✅ Node.js 18+ installed (`node --version`)
- ✅ PostgreSQL 14+ installed and running
- ✅ npm or yarn package manager
- ✅ Git (if cloning from repository)

## 📦 Installation Steps

### Step 1: Install Dependencies (2 minutes)

\`\`\`bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
\`\`\`

### Step 2: Setup Database (2 minutes)

\`\`\`bash
# Create PostgreSQL database
createdb fluxstore

# Or using psql:
psql -U postgres
CREATE DATABASE fluxstore;
\q

# The .env file is already created with default values
# Edit if you need different database credentials:
# nano .env
\`\`\`

### Step 3: Initialize Database (1 minute)

\`\`\`bash
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed sample data (optional but recommended)
node prisma/seed.js
\`\`\`

### Step 4: Start Development Server (30 seconds)

\`\`\`bash
# Start both backend and frontend
npm run dev
\`\`\`

That's it! 🎉

## 🌐 Access Your Store

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Database Studio**: Run `npm run prisma:studio` then visit http://localhost:5555

## 🔐 Admin Panel Access

1. Go to http://localhost:3000
2. Look at the **bottom-left corner** (it's invisible)
3. Click it (or use one of these methods):
   - Single click
   - Triple click
   - Long press (mobile)
   - Hover for 2 seconds (desktop)
4. Enter access code: **okjwsd777@**
5. You're in! 🎊

## 📱 What to Do Next

### 1. Add Your First Product
- Access admin panel
- Go to "Products"
- Click "Add Product"
- Fill in details
- Save

### 2. Create Categories
- Go to "Categories" in admin
- Click "Add Category"
- Create main categories (e.g., "Cybersecurity")
- Create subcategories (e.g., "Courses" under "Cybersecurity")

### 3. Customize Contact Info
- Go to "Settings" in admin
- Update Telegram URL
- Update Instagram URL
- Or edit `.env` file:
  \`\`\`env
  TELEGRAM_CONTACT=https://t.me/your_username
  INSTAGRAM_CONTACT=https://instagram.com/your_username
  \`\`\`

### 4. Change Admin Access Code
**IMPORTANT for production!**

Edit `.env`:
\`\`\`env
ADMIN_ACCESS_CODE=your-new-secure-code-here
\`\`\`

Restart server:
\`\`\`bash
# Stop with Ctrl+C, then:
npm run dev
\`\`\`

## 🐛 Troubleshooting

### Database Connection Failed
\`\`\`bash
# Check PostgreSQL is running:
sudo systemctl status postgresql  # Linux
brew services list  # macOS

# Check database exists:
psql -U postgres -l | grep fluxstore
\`\`\`

### Port Already in Use
\`\`\`bash
# Change ports in .env:
PORT=5001  # Backend port

# Change in client/vite.config.js:
server: { port: 3001 }
\`\`\`

### Prisma Client Issues
\`\`\`bash
# Regenerate Prisma client:
npm run prisma:generate

# Reset database (WARNING: deletes all data):
npx prisma migrate reset
\`\`\`

### Module Not Found Errors
\`\`\`bash
# Clear and reinstall:
rm -rf node_modules client/node_modules
npm install
cd client && npm install && cd ..
\`\`\`

## 📚 Sample Data Included

After seeding, you'll have:
- ✅ 4 main categories
- ✅ 3 subcategories
- ✅ 4 featured products
- ✅ Admin credentials
- ✅ Site settings

## 🎨 Customization Quick Tips

### Change Store Name
Edit `client/src/components/Layout/Header.jsx`:
\`\`\`jsx
<span className="text-2xl font-display font-bold gradient-text">
  Your Store Name
</span>
\`\`\`

### Change Colors
Edit `client/tailwind.config.js`:
\`\`\`javascript
colors: {
  primary: {
    500: '#your-color',  // Main brand color
  },
  accent: {
    500: '#your-color',  // Accent color
  }
}
\`\`\`

### Change Background
Edit `client/src/index.css`:
\`\`\`css
body {
  background: your-gradient-or-color;
}
\`\`\`

## 🚀 Ready for Production?

See detailed deployment guide: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

Quick production build:
\`\`\`bash
# Build frontend
cd client && npm run build && cd ..

# Set environment
export NODE_ENV=production

# Start production server
npm start
\`\`\`

## 📖 Further Reading

- [README.md](README.md) - Full documentation
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) - Production deployment
- [docs/DATABASE_ERD.md](docs/DATABASE_ERD.md) - Database schema
- [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md) - Code organization
- [docs/ADMIN_DISABLE.md](docs/ADMIN_DISABLE.md) - Remove admin panel

## 🎯 Quick Commands Reference

\`\`\`bash
# Development
npm run dev              # Start both frontend & backend
npm run server           # Backend only
npm run client           # Frontend only

# Database
npm run prisma:generate  # Generate Prisma client
npm run prisma:migrate   # Run migrations
npm run prisma:studio    # Open database GUI

# Production
npm run build           # Build frontend
npm start              # Start production server

# Utilities
node scripts/generate-erd.js  # Generate ERD diagram
node prisma/seed.js           # Seed database
\`\`\`

## ✨ Features to Test

1. **Browse Products** - Click on product cards to view details
2. **Search** - Use the search bar in header
3. **Categories** - Navigate through categories and subcategories
4. **Buy Button** - Click "Buy Now" to see contact modal
5. **Custom Request** - Submit a custom solution request
6. **Admin Panel** - Access via hidden trigger
7. **Reviews** - Submit and approve reviews
8. **Ratings** - Rate products (5-star system)

## 🆘 Need Help?

- **Telegram**: https://t.me/Flux_s
- **Instagram**: https://instagram.com/flux__store
- Check [README.md](README.md) for detailed documentation
- Review error logs in `server/logs/`

---

**Happy Building! 🚀**

Your professional e-commerce platform is ready to use!
