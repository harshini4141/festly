# Backend Deployment Guide - Render.com

## Prerequisites
- GitHub account
- Render.com account (free): https://render.com/
- Your backend code pushed to GitHub

## Option 1: Deploy with Render (Recommended - Easiest)

### Step 1: Push Backend to GitHub

1. **Initialize Git in backend folder** (if not already done):
```powershell
cd backend
git init
git add .
git commit -m "Initial backend commit"
```

2. **Create a new GitHub repository** and push:
```powershell
git remote add origin https://github.com/harshini4141/festly-backend.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy Database on Railway (Free Tier)

1. Go to https://railway.app/
2. Sign in with GitHub
3. Click "New Project" → "Provision MySQL"
4. Once created, click on MySQL → "Connect" tab
5. Copy these values:
   - `MYSQL_HOST`
   - `MYSQL_PORT` (usually 3306)
   - `MYSQL_USER`
   - `MYSQL_PASSWORD`
   - `MYSQL_DATABASE`

### Step 3: Deploy Backend on Render

1. Go to https://render.com/
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository: `festly-backend`
5. Configure the service:
   - **Name**: `festly-backend`
   - **Region**: Oregon (US West)
   - **Branch**: `main`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

6. **Add Environment Variables** (click "Advanced" → "Add Environment Variable"):
   ```
   NODE_ENV=production
   DB_HOST=<from Railway>
   DB_PORT=3306
   DB_USER=<from Railway>
   DB_PASSWORD=<from Railway>
   DB_NAME=<from Railway>
   JWT_SECRET=<generate a random 64-character string>
   PORT=3000
   ```

7. Click "Create Web Service"

8. Wait 5-10 minutes for deployment to complete

9. Once deployed, you'll get a URL like: `https://festly-backend.onrender.com`

### Step 4: Test Backend

Test your backend is working:
```powershell
curl https://festly-backend.onrender.com/health
```

Should return: `{"status":"ok"}`

### Step 5: Update Frontend to Use Backend

1. Edit `frontend/.env`:
```env
# Add this line (replace with your actual Render URL)
VITE_API_BASE_URL=https://festly-backend.onrender.com
```

2. Rebuild and redeploy frontend:
```powershell
cd frontend
npm run build
cd ..
firebase deploy --only hosting
```

## Option 2: Deploy with Railway (Alternative)

Railway can host both database and backend together:

1. Go to https://railway.app/
2. Sign in with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your backend repository
5. Add MySQL service to the same project
6. Add environment variables (Railway auto-connects MySQL)
7. Deploy!

## Option 3: Firebase Functions (Requires Billing)

If you want to use Firebase Functions:

1. Enable billing in Firebase Console
2. Enable Firestore
3. Convert backend to Firebase Functions
4. Deploy with: `firebase deploy --only functions`

**Note**: This requires a paid Firebase plan (Blaze)

## Troubleshooting

### Backend won't start
- Check environment variables are set correctly
- Check logs in Render dashboard
- Ensure database is accessible

### CORS errors
- Your backend already has CORS configured for `localhost:5173` and `localhost:5174`
- After deployment, you may need to add your Firebase Hosting URL to CORS origins

### Database connection fails
- Check database credentials
- Ensure database allows external connections
- Check database is in same region for better performance

## Free Tier Limits

### Render.com Free Tier:
- Web services spin down after 15 minutes of inactivity
- 750 hours/month compute time (enough for 1 service running 24/7)
- 100 GB bandwidth/month

### Railway Free Tier:
- $5 credit/month (usually enough for small apps)
- No sleep mode
- Better for always-on services

## Cost Estimate

**Completely Free Setup:**
- Frontend: Firebase Hosting (Free forever)
- Backend: Render.com (Free tier - may sleep)
- Database: Railway MySQL (Free $5/month credit)

**Total**: $0/month (with some limitations)

## Next Steps After Deployment

1. ✅ Backend deployed and accessible
2. ✅ Frontend updated with backend URL
3. ✅ Frontend redeployed
4. Test the full flow:
   - Register/Login
   - Create vendor profile
   - Book event as customer
   - Accept booking as vendor
   - Complete and review

## Environment Variables Reference

Create a `.env.production` file for reference (don't commit!):

```env
# Production Environment Variables
NODE_ENV=production
DB_HOST=<your-railway-mysql-host>
DB_PORT=3306
DB_USER=<your-railway-mysql-user>
DB_PASSWORD=<your-railway-mysql-password>
DB_NAME=festy_db
JWT_SECRET=<your-generated-secret>
PORT=3000
```

---

**Questions?** Check:
- Render Dashboard: https://dashboard.render.com/
- Railway Dashboard: https://railway.app/dashboard
- Firebase Console: https://console.firebase.google.com/
