@echo off
echo Uploading Smart Classroom Scheduler to GitHub...

cd /d "%~dp0"

echo Adding files to Git...
git add .

echo Committing changes...
git commit -m "Initial commit: Smart Classroom Scheduler with Modern UI/UX"

echo Pushing to GitHub...
git push -u origin main

echo Upload complete!
pause
