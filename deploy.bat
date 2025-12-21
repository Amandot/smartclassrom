@echo off
echo ========================================
echo   Smart Classroom Scheduler Deployment
echo ========================================
echo.

echo Checking if you're logged in to Vercel...
vercel whoami
if %errorlevel% neq 0 (
    echo Please login to Vercel first:
    echo vercel login
    pause
    exit /b 1
)

echo.
echo Starting deployment...
echo.

vercel --prod

echo.
echo ========================================
echo   Deployment Complete!
echo ========================================
echo.
echo Your app should now be live at the URL shown above.
echo.
echo Test URLs:
echo - Health Check: [your-url]/health
echo - Login: [your-url]/login (admin/admin123)
echo - Dashboard: [your-url]/dashboard
echo.
pause