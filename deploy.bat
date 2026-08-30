@echo off
REM Tech Knowledge Platform - Free Deployment Setup Script for Windows
REM This script helps you deploy to Render.com for free

echo.
echo 🚀 Tech Knowledge Testing Platform - Free Deployment Setup
echo ============================================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git is not installed. Please install Git first.
    pause
    exit /b 1
)

echo 📋 Step 1: Verify Git Configuration
echo.
echo Current Git User:
git config user.name
git config user.email
echo.
set /p git_correct="Is this correct? (y/n): "
if /i not "%git_correct%"=="y" (
    set /p git_user="Enter your Git username: "
    set /p git_email="Enter your Git email: "
    git config --global user.name "%git_user%"
    git config --global user.email "%git_email%"
    echo ✅ Git configuration updated!
)

echo.
echo 📋 Step 2: Generate JWT Secret
echo.
echo ℹ️  To generate JWT_SECRET, run in PowerShell or Command Prompt:
echo    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
echo.
set /p jwt_secret="Enter your generated JWT Secret or press Enter to skip: "

echo.
echo 📋 Step 3: Create .env File
echo.
set /p mongodb_uri="Enter MongoDB Connection String (from MongoDB Atlas): "
if "%jwt_secret%"==" set /p jwt_secret="Enter JWT Secret again: "

echo # Server Configuration > .env
echo PORT=10000 >> .env
echo NODE_ENV=production >> .env
echo. >> .env
echo # Database >> .env
echo MONGODB_URI=%mongodb_uri% >> .env
echo. >> .env
echo # JWT >> .env
echo JWT_SECRET=%jwt_secret% >> .env
echo JWT_EXPIRE=7d >> .env
echo. >> .env
echo # Frontend >> .env
echo FRONTEND_URL=https://your-app-name.onrender.com >> .env

echo ✅ .env file created!
echo.
echo ⚠️  IMPORTANT: Update FRONTEND_URL in .env after deployment

echo.
echo 📋 Step 4: Prepare for Git Push
echo.
echo Adding all files...
git add .
echo ✅ Files staged

echo.
set /p commit_msg="Enter commit message (default: 'Prepare for deployment'): "
if "%commit_msg%"==" set commit_msg=Prepare for deployment

echo Committing changes...
git commit -m "%commit_msg%"

echo.
set /p ready_push="Ready to push to GitHub? (y/n): "
if /i "%ready_push%"=="y" (
    git push origin main
    echo ✅ Changes pushed to GitHub!
) else (
    echo ℹ️  Skipped Git push
)

echo.
echo ============================================================
echo 🎉 Setup Complete! Next Steps:
echo ============================================================
echo.
echo 1. Go to https://render.com
echo 2. Sign up with GitHub
echo 3. Create new Web Service
echo 4. Connect your GitHub repository
echo 5. Add these environment variables:
echo    - NODE_ENV: production
echo    - PORT: 10000
echo    - MONGODB_URI: (your MongoDB connection string)
echo    - JWT_SECRET: (generated above)
echo    - FRONTEND_URL: (your render app URL)
echo.
echo 6. Select 'Free' plan
echo 7. Click 'Create Web Service'
echo 8. Wait 3-5 minutes for deployment
echo.
echo Your app will be available at: https://your-app-name.onrender.com
echo.
echo Need help? Check FREE_DEPLOYMENT.md
echo.
pause