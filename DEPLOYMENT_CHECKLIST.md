# Quick Deployment Checklist

## Pre-Deployment
- [ ] MongoDB Atlas account created
- [ ] Database user created
- [ ] IP whitelist configured
- [ ] Connection string copied
- [ ] JWT secret generated
- [ ] All files committed to Git
- [ ] Repository pushed to GitHub

## Render.com Setup
- [ ] Render account created
- [ ] GitHub connected to Render
- [ ] Repository selected
- [ ] Build command: `npm install`
- [ ] Start command: `npm start`
- [ ] Free tier selected
- [ ] Environment variables added:
  - [ ] NODE_ENV = production
  - [ ] PORT = 10000
  - [ ] MONGODB_URI = (your connection string)
  - [ ] JWT_SECRET = (your generated secret)
  - [ ] FRONTEND_URL = (your render URL)

## Post-Deployment
- [ ] Deployment completed (3-5 minutes)
- [ ] App URL received
- [ ] Health check endpoint working
- [ ] User registration tested
- [ ] User login tested
- [ ] Database connection verified
- [ ] Frontend loads correctly
- [ ] API endpoints responding

## Optimization (Optional)
- [ ] Setup UptimeRobot to keep app awake
- [ ] Configure custom domain (if desired)
- [ ] Setup monitoring/alerts
- [ ] Test on different browsers
- [ ] Test on mobile devices

## Important URLs
- [ ] Production URL: `https://your-app-name.onrender.com`
- [ ] API Base URL: `https://your-app-name.onrender.com/api`
- [ ] Health Check: `https://your-app-name.onrender.com/api/health`
- [ ] MongoDB Atlas: https://cloud.mongodb.com
- [ ] Render Dashboard: https://dashboard.render.com