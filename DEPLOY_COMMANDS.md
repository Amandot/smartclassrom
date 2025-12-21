# 🚀 Deploy Commands for Smart Classroom Scheduler

## Step-by-Step Deployment

### 1. Open Command Prompt (CMD)
- Press `Win + R`, type `cmd`, press Enter
- Navigate to your project directory:
```cmd
cd D:\smartclassrom
```

### 2. Deploy to Vercel
Run this command and follow the prompts:
```cmd
vercel --prod
```

### 3. Answer the Prompts
When prompted, answer as follows:

**Question 1:** `Set up and deploy "D:\smartclassrom"?`
- **Answer:** `Y` (Yes)

**Question 2:** `Which scope should contain your project?`
- **Answer:** Select your account (use arrow keys, press Enter)

**Question 3:** `Link to existing project?`
- **Answer:** `N` (No, create new project)

**Question 4:** `What's your project's name?`
- **Answer:** `smart-classroom-scheduler` (or press Enter for default)

**Question 5:** `In which directory is your code located?`
- **Answer:** `./` (current directory, press Enter)

**Question 6:** `Want to modify these settings?`
- **Answer:** `N` (No)

### 4. Wait for Deployment
The deployment will:
- ✅ Build your project
- ✅ Upload files
- ✅ Deploy to production
- ✅ Provide you with a live URL

### 5. Expected Output
You should see something like:
```
✅ Production: https://smart-classroom-scheduler-xxx.vercel.app [copied to clipboard] [2s]
📝 Deployed to production. Run `vercel --prod` to overwrite later.
💡 To change the domain or build command, go to https://vercel.com/your-project
```

### 6. Test Your Deployment
Once deployed, test these URLs:
- **Main App:** `https://your-app.vercel.app/`
- **Health Check:** `https://your-app.vercel.app/health`
- **Login:** `https://your-app.vercel.app/login` (admin/admin123)

## Alternative: Deploy from GitHub
If you prefer, you can also:
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from GitHub: `Amandot/smartclassrom`
4. Deploy automatically

## Troubleshooting
If deployment fails:
1. Check the build logs
2. Ensure all files are committed to Git
3. Verify Node.js version is 24.x in package.json
4. Run `vercel logs` to see error details

## Login Credentials for Testing
- **Username:** admin
- **Password:** admin123