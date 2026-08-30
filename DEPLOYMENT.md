# Deployment Guide

## Prerequisites
- Node.js v14+
- MongoDB (Atlas or self-hosted)
- npm/yarn
- Git

## Environment Variables

Create a `.env` file in the root directory:

```bash
# Server
PORT=5000
NODE_ENV=production

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tech-knowledge-platform

# JWT
JWT_SECRET=your-super-secret-key-change-this-in-production
JWT_EXPIRE=7d

# Frontend
FRONTEND_URL=https://yourdomain.com

# Email (Optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start MongoDB
```bash
# Local MongoDB
mongod

# OR use MongoDB Atlas - update MONGODB_URI in .env
```

### 3. Run Development Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### 4. Access Application
- Open browser to `http://localhost:5000`
- Register a new account or login

## Production Deployment

### Option 1: Heroku

#### Prerequisites
- Heroku CLI installed
- GitHub account connected to Heroku

#### Steps

1. **Create Heroku App**
```bash
heroku create your-app-name
```

2. **Set Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
heroku config:set JWT_SECRET=your-production-secret-key
heroku config:set FRONTEND_URL=https://your-app-name.herokuapp.com
```

3. **Deploy**
```bash
git push heroku main
```

4. **View Logs**
```bash
heroku logs --tail
```

### Option 2: AWS EC2

1. **Launch EC2 Instance**
   - Choose Ubuntu 20.04 LTS
   - Open ports 80, 443, 5000 in security group

2. **Connect via SSH**
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

3. **Install Dependencies**
```bash
sudo apt update
sudo apt install nodejs npm git curl -y
```

4. **Clone Repository**
```bash
git clone https://github.com/NDAMNSACLEMENT/tech-knowledge-testing-platform.git
cd tech-knowledge-testing-platform
```

5. **Install Node Packages**
```bash
npm install --production
```

6. **Setup Environment**
```bash
cp .env.example .env
# Edit .env with production values
```

7. **Setup PM2 (Process Manager)**
```bash
sudo npm install -g pm2
pm2 start server.js --name "tech-quiz"
pm2 startup
pm2 save
```

8. **Setup Nginx (Reverse Proxy)**
```bash
sudo apt install nginx
```

Create `/etc/nginx/sites-available/default`:
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Restart Nginx:
```bash
sudo systemctl restart nginx
```

9. **Setup SSL Certificate (Let's Encrypt)**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Option 3: Digital Ocean App Platform

1. **Connect Repository**
   - Go to Digital Ocean Apps
   - Click "Create App"
   - Select your GitHub repository

2. **Configure App**
   - Set Node as runtime
   - Add environment variables
   - Set build command: `npm install`
   - Set run command: `npm start`

3. **Configure Database**
   - Add MongoDB as a service
   - Or use MongoDB Atlas

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

## Database Setup

### MongoDB Atlas (Recommended)

1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Create database user
5. Get connection string
6. Add to `.env` as `MONGODB_URI`

### Self-Hosted MongoDB

1. Install MongoDB on your server
2. Configure security (authentication, firewall)
3. Use connection string: `mongodb://localhost:27017/tech-knowledge-platform`

## Monitoring & Maintenance

### Health Check
```bash
curl http://your-domain/api/health
```

### View Logs (PM2)
```bash
pm2 logs tech-quiz
pm2 monit
```

### Database Backup
```bash
# MongoDB Atlas has built-in backup
# Or use MongoDB tools:
mongodump --uri="$MONGODB_URI" --out=/backup/path
```

### Update Application
```bash
git pull origin main
npm install
pm2 restart tech-quiz
```

## Performance Optimization

1. **Enable GZIP Compression**
```javascript
const compression = require('compression');
app.use(compression());
```

2. **Add Caching Headers**
```javascript
app.use(express.static('public', {
  maxAge: '1d',
  etag: false
}));
```

3. **Database Indexing**
Ensure indexes are created:
```javascript
// In models
userSchema.index({ email: 1 });
quizSchema.index({ domain: 1, difficulty: 1 });
```

4. **API Rate Limiting**
```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);
```

## Security Best Practices

1. **HTTPS Only**
   - Always use SSL/TLS certificates
   - Redirect HTTP to HTTPS

2. **Environment Variables**
   - Never commit `.env` file
   - Use `.env.example` as template

3. **JWT Secret**
   - Use strong, random secret
   - Change regularly in production

4. **Input Validation**
   - Validate all user inputs
   - Use mongoose schema validation

5. **CORS Configuration**
   - Restrict origins in production
   - Only allow your frontend domain

6. **Database Security**
   - Use MongoDB authentication
   - Use VPC/network security
   - Regular backups

7. **Dependency Updates**
```bash
npm audit
npm audit fix
```

## Troubleshooting

### Port Already in Use
```bash
# Change port in .env or:
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Error
- Check MONGODB_URI format
- Verify database is running
- Check firewall/network access
- Test with MongoDB Compass

### CORS Errors
- Check CORS configuration in server.js
- Verify FRONTEND_URL in environment
- Check browser console for specific error

### Memory Leaks
```bash
pm2 start server.js --max-memory-restart 500M
```

## Scaling

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Run multiple instances with PM2 cluster mode
- Use MongoDB replication

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Add caching layer (Redis)

## Monitoring Tools

- **PM2 Plus**: https://app.pm2.io
- **Sentry**: Error tracking
- **DataDog**: Performance monitoring
- **New Relic**: Application monitoring

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm test
      - run: |
          git config --global user.email "actions@github.com"
          git config --global user.name "GitHub Actions"
      - run: npm run build
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: ${{ secrets.HEROKU_APP_NAME }}
          heroku_email: ${{ secrets.HEROKU_EMAIL }}
```

## Support

For deployment issues, refer to:
- [Node.js Documentation](https://nodejs.org/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Heroku Documentation](https://devcenter.heroku.com/)
- [AWS EC2 Documentation](https://docs.aws.amazon.com/ec2/)
