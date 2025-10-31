# 🚀 Complete Backend Deployment Guide

## 3 FREE Backend Hosting Options

---

## Option 1: Render.com (RECOMMENDED) ⭐

### ✅ Pros
- **100% FREE** - No credit card required
- Easy setup with GitHub
- Automatic deployments
- 750 hours/month free
- Built-in HTTPS
- Simple dashboard

### ⚠️ Cons
- Spins down after 15 min inactivity (30-60s cold start)
- In-memory data resets on restart

### 📋 Deployment Steps

1. **Create GitHub Repository**
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Backend setup"
   ```

2. **Push to GitHub**
   - Go to https://github.com/new
   - Create repo: `festly-backend`
   - Copy commands:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/festly-backend.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Render**
   - Go to https://render.com
   - Sign up with GitHub
   - Click **"New +"** → **"Web Service"**
   - Select your `festly-backend` repo
   - Settings:
     - **Name:** `festly-api`
     - **Environment:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`
     - **Plan:** **Free**
   - Click **"Create Web Service"**

4. **Wait 2-3 minutes** for deployment

5. **Get Your URL:** `https://festly-api.onrender.com`

6. **Test:**
   ```bash
   curl https://festly-api.onrender.com/health
   ```

---

## Option 2: Railway.app 🚂

### ✅ Pros
- $5 free credit/month
- No cold starts
- Better performance
- Easy setup

### ⚠️ Cons
- Requires credit card after trial
- Limited free usage

### 📋 Deployment Steps

1. **Go to:** https://railway.app
2. **Sign up with GitHub**
3. **Click "New Project"** → **"Deploy from GitHub repo"**
4. **Select:** `festly-backend`
5. **Settings:**
   - **Start Command:** `npm start`
   - Add environment variable: `PORT=3000`
6. **Deploy automatically**
7. **Get URL from dashboard**

---

## Option 3: Cyclic.sh 🔄

### ✅ Pros
- Always free tier
- No cold starts on free tier
- AWS-based (fast)
- Easy deployment

### ⚠️ Cons
- Requires GitHub account
- Limited resources on free tier

### 📋 Deployment Steps

1. **Go to:** https://app.cyclic.sh
2. **Sign up with GitHub**
3. **Click "Link Your Own"**
4. **Select:** `festly-backend` repo
5. **Deploy automatically**
6. **Get URL:** `https://your-app.cyclic.app`

---

## 🔗 Connect Backend to Frontend

After deploying backend, update your frontend:

1. **Update frontend/.env:**
   ```env
   # Replace with your actual backend URL
   VITE_API_BASE_URL=https://festly-api.onrender.com
   ```

2. **Rebuild frontend:**
   ```bash
   cd frontend
   npm run build
   ```

3. **Redeploy to Firebase:**
   ```bash
   cd ..
   firebase deploy --only hosting
   ```

4. **Test your live app:**
   - Go to: https://festly-6c3f1.web.app
   - Try creating a vendor or order
   - Check browser console for API calls

---

## 🗄️ Add Database (Optional but Recommended)

### MongoDB Atlas (FREE)

**Why?** Data persists even when server restarts

1. **Sign up:** https://www.mongodb.com/cloud/atlas/register
2. **Create free cluster** (M0 - 512MB)
3. **Create database user**
4. **Get connection string:**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/festly
   ```

5. **Update backend/server.js:** (I can help with this)

6. **Install mongoose:**
   ```bash
   cd backend
   npm install mongoose
   ```

7. **Add to Render environment variables:**
   ```
   MONGODB_URI=your_connection_string
   ```

---

## 📊 Comparison Table

| Feature | Render | Railway | Cyclic |
|---------|--------|---------|--------|
| **Free Tier** | ✅ Always | ✅ $5 credit | ✅ Always |
| **Credit Card** | ❌ Not needed | ⚠️ After trial | ❌ Not needed |
| **Cold Starts** | ⚠️ Yes (15min) | ❌ No | ❌ No |
| **Deploy Speed** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Ease of Use** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Custom Domain** | ✅ Free | ✅ Free | ✅ Free |
| **HTTPS** | ✅ Auto | ✅ Auto | ✅ Auto |

---

## 🧪 Test Your Backend

### Using Browser
Visit: `https://your-backend-url.com/health`

### Using Postman/Thunder Client

**Create Vendor:**
```http
POST https://your-backend-url.com/api/vendors
Content-Type: application/json

{
  "name": "Test Caterer",
  "serviceType": "Caterer",
  "location": "Mumbai",
  "contact": {
    "phone": "9876543210",
    "email": "test@example.com"
  }
}
```

**Get Vendors:**
```http
GET https://your-backend-url.com/api/vendors
```

---

## 🐛 Troubleshooting

### Backend not responding?
1. Check Render dashboard for errors
2. Look at deployment logs
3. Verify start command is `npm start`
4. Check if PORT environment variable is set

### Frontend can't connect to backend?
1. Check CORS is enabled (already done in code)
2. Verify API URL in frontend/.env
3. Check browser console for errors
4. Test backend directly first

### Data disappearing?
- Normal with in-memory storage
- Add MongoDB Atlas for persistence
- Data resets when server restarts or redeploys

---

## 🎯 Recommended Setup

**For Development:**
```
Frontend (Local) → Backend (Local)
http://localhost:5173 → http://localhost:3000
```

**For Production:**
```
Frontend (Firebase) → Backend (Render)
https://festly-6c3f1.web.app → https://festly-api.onrender.com
```

---

## 🚀 Quick Commands

```bash
# Install backend dependencies
cd backend
npm install

# Run locally
npm start

# Test local backend
curl http://localhost:3000/health

# Deploy to Render (after GitHub setup)
git add .
git commit -m "Update"
git push origin main
# Render auto-deploys on push

# Update frontend with new backend URL
cd ../frontend
# Edit .env file
npm run build
cd ..
firebase deploy --only hosting
```

---

## 📞 Need Help?

1. **Backend not deploying?** 
   - Check Render logs in dashboard
   - Verify package.json has correct start script

2. **Frontend not connecting?**
   - Verify VITE_API_BASE_URL in .env
   - Check browser network tab
   - Test backend URL directly

3. **Want database?**
   - I can help integrate MongoDB Atlas
   - Just ask!

---

## ✅ Next Steps

1. **Choose hosting:** Render (recommended)
2. **Deploy backend:** Follow steps above
3. **Get backend URL**
4. **Update frontend .env**
5. **Redeploy frontend**
6. **Test complete app**
7. **(Optional) Add MongoDB for persistence**

**Ready to deploy? Let me know which option you prefer!** 🚀
