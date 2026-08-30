#!/bin/bash

# Tech Knowledge Platform - Free Deployment Setup Script
# This script helps you deploy to Render.com for free

echo "🚀 Tech Knowledge Testing Platform - Free Deployment Setup"
echo "============================================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

echo "📋 Step 1: Verify Git Configuration"
echo ""
echo "Current Git User:"
git config user.name
git config user.email
echo ""
read -p "Is this correct? (y/n): " git_correct
if [ "$git_correct" != "y" ]; then
    read -p "Enter your Git username: " git_user
    read -p "Enter your Git email: " git_email
    git config --global user.name "$git_user"
    git config --global user.email "$git_email"
    echo "✅ Git configuration updated!"
fi

echo ""
echo "📋 Step 2: Generate JWT Secret"
echo ""
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))" 2>/dev/null || echo "")
if [ -z "$JWT_SECRET" ]; then
    echo "ℹ️  Node.js not found. You can generate JWT_SECRET manually:"
    echo "   node -e \"console.log(require('crypto').randomBytes(32).toString('hex'))\""
else
    echo "Generated JWT_SECRET:"
    echo "$JWT_SECRET"
    echo ""
    echo "⚠️  Save this somewhere safe! You'll need it for environment variables."
fi

echo ""
echo "📋 Step 3: Create .env File"
echo ""
read -p "Enter MongoDB Connection String (from MongoDB Atlas): " mongodb_uri
read -p "Enter JWT Secret (or leave blank to use generated one): " jwt_secret_input

if [ -z "$jwt_secret_input" ]; then
    jwt_secret="$JWT_SECRET"
else
    jwt_secret="$jwt_secret_input"
fi

cat > .env << EOF
# Server Configuration
PORT=10000
NODE_ENV=production

# Database
MONGODB_URI=$mongodb_uri

# JWT
JWT_SECRET=$jwt_secret
JWT_EXPIRE=7d

# Frontend
FRONTEND_URL=https://your-app-name.onrender.com
EOF

echo "✅ .env file created!"
echo ""
echo "⚠️  IMPORTANT: Update FRONTEND_URL in .env after deployment"

echo ""
echo "📋 Step 4: Prepare for Git Push"
echo ""
echo "Adding all files..."
git add .
echo "✅ Files staged"

echo ""
read -p "Enter commit message (default: 'Prepare for deployment'): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="Prepare for deployment"
fi

echo "Committing changes..."
git commit -m "$commit_msg" || echo "ℹ️  No changes to commit"

echo ""
echo "📋 Step 5: Push to GitHub"
echo ""
read -p "Ready to push to GitHub? (y/n): " ready_push
if [ "$ready_push" = "y" ]; then
    git push origin main
    echo "✅ Changes pushed to GitHub!"
else
    echo "ℹ️  Skipped Git push"
fi

echo ""
echo "============================================================"
echo "🎉 Setup Complete! Next Steps:"
echo "============================================================"
echo ""
echo "1. Go to https://render.com"
echo "2. Sign up with GitHub"
echo "3. Create new Web Service"
echo "4. Connect your GitHub repository"
echo "5. Add these environment variables:"
echo "   - NODE_ENV: production"
echo "   - PORT: 10000"
echo "   - MONGODB_URI: (your MongoDB connection string)"
echo "   - JWT_SECRET: (generated above)"
echo "   - FRONTEND_URL: (your render app URL)"
echo ""
echo "6. Select 'Free' plan"
echo "7. Click 'Create Web Service'"
echo "8. Wait 3-5 minutes for deployment"
echo ""
echo "Your app will be available at: https://your-app-name.onrender.com"
echo ""
echo "Need help? Check FREE_DEPLOYMENT.md"
echo ""