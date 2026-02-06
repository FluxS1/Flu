# 🚀 Deployment Guide - Flux Store

Complete guide for deploying Flux Store to production.

## 📋 Pre-Deployment Checklist

- [ ] PostgreSQL database ready
- [ ] Environment variables configured
- [ ] Admin access code changed
- [ ] Contact URLs updated
- [ ] Frontend built successfully
- [ ] Database migrated and seeded
- [ ] SSL certificate ready (for production domain)

## 🌐 Deployment Options

### Option 1: Single Server Deployment (Recommended for Start)

Deploy both backend and frontend on one server.

#### Hosting Providers:
- **DigitalOcean** ($5-10/month)
- **Linode** ($5-10/month)
- **AWS Lightsail** ($3.50-10/month)
- **Hetzner** (€3-5/month)

### Option 2: Separated Deployment

Deploy backend and frontend separately for better scalability.

#### Backend Hosting:
- Railway
- Render
- Heroku
- AWS EC2
- DigitalOcean App Platform

#### Frontend Hosting:
- Vercel
- Netlify
- Cloudflare Pages
- AWS S3 + CloudFront

### Option 3: Docker Deployment

Containerized deployment for easy scaling and management.

## 🔧 Single Server Deployment (Ubuntu/Debian)

### 1. Server Setup

\`\`\`bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install PM2 (process manager)
sudo npm install -g pm2
\`\`\`

### 2. Database Setup

\`\`\`bash
# Switch to postgres user
sudo -u postgres psql

# Create database and user
CREATE DATABASE fluxstore;
CREATE USER fluxadmin WITH ENCRYPTED PASSWORD 'your-secure-password';
GRANT ALL PRIVILEGES ON DATABASE fluxstore TO fluxadmin;
\\q
\`\`\`

### 3. Clone and Setup Application

\`\`\`bash
# Clone repository
cd /var/www
sudo git clone <your-repo-url> flux-store
cd flux-store

# Install dependencies
npm install
cd client && npm install && cd ..

# Create .env file
sudo nano .env
\`\`\`

### 4. Configure Environment

\`\`\`env
DATABASE_URL="postgresql://fluxadmin:your-secure-password@localhost:5432/fluxstore"
PORT=5000
NODE_ENV=production
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters
ADMIN_ACCESS_CODE=your-new-secure-access-code
TELEGRAM_CONTACT=https://t.me/your_telegram
INSTAGRAM_CONTACT=https://instagram.com/your_instagram
FRONTEND_URL=https://yourdomain.com
\`\`\`

### 5. Build and Migrate

\`\`\`bash
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed database (optional)
node prisma/seed.js

# Build frontend
cd client && npm run build && cd ..
\`\`\`

### 6. Start with PM2

\`\`\`bash
# Start application
pm2 start server/index.js --name flux-store

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Follow the command it outputs
\`\`\`

### 7. Configure Nginx

\`\`\`bash
sudo nano /etc/nginx/sites-available/flux-store
\`\`\`

\`\`\`nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Frontend (React app)
    location / {
        root /var/www/flux-store/client/dist;
        try_files $uri $uri/ /index.html;
        
        # Enable gzip compression
        gzip on;
        gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
\`\`\`

\`\`\`bash
# Enable site
sudo ln -s /etc/nginx/sites-available/flux-store /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
\`\`\`

### 8. SSL Certificate (HTTPS)

\`\`\`bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal is set up automatically
# Test renewal
sudo certbot renew --dry-run
\`\`\`

## 🐳 Docker Deployment

### 1. Create Dockerfile

\`\`\`dockerfile
# Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
RUN npx prisma generate

# Build frontend
COPY client/package*.json ./client/
RUN cd client && npm ci

COPY client ./client
RUN cd client && npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/client/dist ./client/dist
COPY server ./server
COPY prisma ./prisma

EXPOSE 5000

CMD ["node", "server/index.js"]
\`\`\`

### 2. Create docker-compose.yml

\`\`\`yaml
version: '3.8'

services:
  db:
    image: postgres:14-alpine
    restart: always
    environment:
      POSTGRES_DB: fluxstore
      POSTGRES_USER: fluxadmin
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  app:
    build: .
    restart: always
    ports:
      - "5000:5000"
    environment:
      DATABASE_URL: postgresql://fluxadmin:${DB_PASSWORD}@db:5432/fluxstore
      NODE_ENV: production
      JWT_SECRET: ${JWT_SECRET}
      ADMIN_ACCESS_CODE: ${ADMIN_ACCESS_CODE}
      TELEGRAM_CONTACT: ${TELEGRAM_CONTACT}
      INSTAGRAM_CONTACT: ${INSTAGRAM_CONTACT}
    depends_on:
      - db

volumes:
  postgres_data:
\`\`\`

### 3. Deploy with Docker

\`\`\`bash
# Build and start
docker-compose up -d

# Run migrations
docker-compose exec app npx prisma migrate deploy

# View logs
docker-compose logs -f app
\`\`\`

## ☁️ Platform-Specific Deployments

### Railway

\`\`\`bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Add PostgreSQL
railway add

# Deploy
railway up
\`\`\`

### Render

1. Connect GitHub repository
2. Create PostgreSQL database
3. Create Web Service
4. Set environment variables
5. Deploy

### Vercel (Frontend Only)

\`\`\`bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd client
vercel

# Set environment variables in Vercel dashboard
\`\`\`

## 🔒 Security Hardening

### 1. Firewall Setup

\`\`\`bash
# Enable UFW
sudo ufw enable

# Allow SSH, HTTP, HTTPS
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443

# Check status
sudo ufw status
\`\`\`

### 2. Fail2Ban (Prevent Brute Force)

\`\`\`bash
# Install
sudo apt install -y fail2ban

# Configure
sudo nano /etc/fail2ban/jail.local
\`\`\`

\`\`\`ini
[sshd]
enabled = true
port = 22
maxretry = 3
bantime = 3600
\`\`\`

### 3. Database Security

\`\`\`bash
# Edit PostgreSQL config
sudo nano /etc/postgresql/14/main/pg_hba.conf

# Only allow local connections
# Change: host all all 0.0.0.0/0 md5
# To: host all all 127.0.0.1/32 md5

# Restart PostgreSQL
sudo systemctl restart postgresql
\`\`\`

### 4. Environment Variables Security

\`\`\`bash
# Secure .env file
chmod 600 .env
chown www-data:www-data .env
\`\`\`

## 📊 Monitoring

### PM2 Monitoring

\`\`\`bash
# View logs
pm2 logs flux-store

# Monitor resources
pm2 monit

# View status
pm2 status
\`\`\`

### Application Logs

\`\`\`bash
# View logs
tail -f /var/www/flux-store/server/logs/combined.log
tail -f /var/www/flux-store/server/logs/error.log
\`\`\`

## 🔄 Updates and Maintenance

### Updating the Application

\`\`\`bash
# Pull latest changes
cd /var/www/flux-store
git pull

# Install dependencies
npm install
cd client && npm install && cd ..

# Run migrations
npm run prisma:migrate

# Rebuild frontend
cd client && npm run build && cd ..

# Restart application
pm2 restart flux-store
\`\`\`

### Database Backup

\`\`\`bash
# Backup database
pg_dump -U fluxadmin fluxstore > backup_$(date +%Y%m%d).sql

# Restore database
psql -U fluxadmin fluxstore < backup_20260206.sql
\`\`\`

### Automated Backups

\`\`\`bash
# Create backup script
sudo nano /usr/local/bin/backup-fluxstore.sh
\`\`\`

\`\`\`bash
#!/bin/bash
BACKUP_DIR="/var/backups/fluxstore"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Database backup
pg_dump -U fluxadmin fluxstore | gzip > $BACKUP_DIR/db_$DATE.sql.gz

# Keep only last 7 days
find $BACKUP_DIR -name "db_*.sql.gz" -mtime +7 -delete
\`\`\`

\`\`\`bash
# Make executable
sudo chmod +x /usr/local/bin/backup-fluxstore.sh

# Add to crontab (daily at 2 AM)
sudo crontab -e
0 2 * * * /usr/local/bin/backup-fluxstore.sh
\`\`\`

## 🎯 Performance Optimization

### 1. Enable Nginx Caching

\`\`\`nginx
# Add to nginx config
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=api_cache:10m max_size=1g inactive=60m;

location /api {
    proxy_cache api_cache;
    proxy_cache_valid 200 5m;
    proxy_cache_use_stale error timeout updating;
    # ... rest of proxy config
}
\`\`\`

### 2. Database Connection Pooling

Already configured in Prisma. Adjust in `prisma/schema.prisma` if needed:

\`\`\`prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  pool_timeout = 20
  connection_limit = 10
}
\`\`\`

### 3. PM2 Cluster Mode

\`\`\`bash
# Use all CPU cores
pm2 start server/index.js --name flux-store -i max
\`\`\`

## 📞 Post-Deployment

### Testing

1. Visit your domain
2. Test all public pages
3. Test admin access trigger
4. Test product browsing
5. Test custom request submission
6. Check admin panel functionality
7. Review security logs
8. Monitor performance

### DNS Configuration

Point your domain to your server:

\`\`\`
A Record:  @ -> your-server-ip
A Record:  www -> your-server-ip
\`\`\`

## 🐛 Troubleshooting

### Application Won't Start

\`\`\`bash
# Check PM2 logs
pm2 logs flux-store --lines 100

# Check Node.js version
node --version  # Should be 18+

# Check database connection
npm run prisma:studio
\`\`\`

### Database Connection Issues

\`\`\`bash
# Test connection
psql -U fluxadmin -d fluxstore -h localhost

# Check PostgreSQL status
sudo systemctl status postgresql
\`\`\`

### Nginx Issues

\`\`\`bash
# Test configuration
sudo nginx -t

# Check error logs
sudo tail -f /var/log/nginx/error.log
\`\`\`

## 🎉 Deployment Complete!

Your Flux Store is now live and ready for customers!

Remember to:
- Change default admin access code
- Set up regular backups
- Monitor logs regularly
- Keep dependencies updated
- Review security logs

---

**Need help?** Contact via Telegram: https://t.me/Flux_s
