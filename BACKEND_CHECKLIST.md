# ✅ Festly Backend - Deployment Checklist

## 📦 What You Just Got

✅ **Free Express.js Backend** - No Firebase billing required!  
✅ **All 4 API Endpoints** - Vendors, Orders, Matching  
✅ **Ready to Deploy** - 3 free hosting options  
✅ **CORS Enabled** - Works with your frontend  
✅ **Complete Documentation** - Step-by-step guides  

---

## 🚀 Quick Deployment (5 Minutes)

### Step 1: Test Locally (Optional)

```bash
# Make sure you're in the backend folder
cd backend

# Start the server
npm start

# Server runs at: http://localhost:3000
```

**Test in browser:** http://localhost:3000/health

---

### Step 2: Deploy to Render.com (FREE)

#### 2.1 Create GitHub Repository

```bash
# Initialize git in backend folder
cd backend
git init
git add .
git commit -m "Initial backend setup"
```

#### 2.2 Create GitHub Repo
1. Go to: https://github.com/new
2. Repository name: `festly-backend`
3. Make it **Public**
4. **Don't** initialize with README
5. Click **"Create repository"**

#### 2.3 Push to GitHub

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/festly-backend.git
git branch -M main
git push -u origin main
```

#### 2.4 Deploy on Render

1. **Go to:** https://render.com
2. **Sign up** with GitHub (free)
3. Click **"New +"** → **"Web Service"**
4. Click **"Connect a repository"** → Select `festly-backend`
5. **Configure:**
   ```
   Name: festly-api
   Environment: Node
   Build Command: npm install
   Start Command: npm start
   Plan: Free
   ```
6. Click **"Create Web Service"**
7. **Wait 2-3 minutes** for deployment
8. **Copy your URL:** `https://festly-api-xxxx.onrender.com`

---

### Step 3: Connect Frontend to Backend

#### 3.1 Update Frontend Environment

```bash
# Go to frontend folder
cd ../frontend

# Open .env file and add:
VITE_API_BASE_URL=https://your-render-url.onrender.com
```

**Example `.env` file:**
```env
# Firebase Config (existing)
VITE_FIREBASE_API_KEY=AIzaSyCfqsUdgcw5xrxuQKsUApyFcnONxEQPDr0
VITE_FIREBASE_AUTH_DOMAIN=festly-6c3f1.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=festly-6c3f1
VITE_FIREBASE_STORAGE_BUCKET=festly-6c3f1.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=92199085081
VITE_FIREBASE_APP_ID=1:92199085081:web:13cc4902bc20feb0403688
VITE_FIREBASE_MEASUREMENT_ID=G-95RV98B2X2

# Backend API (NEW - add this line)
VITE_API_BASE_URL=https://festly-api-xxxx.onrender.com
```

#### 3.2 Rebuild and Redeploy Frontend

```bash
# Build with new API URL
npm run build

# Deploy to Firebase
cd ..
firebase deploy --only hosting
```

---

### Step 4: Test Your Live App

1. **Open:** https://festly-6c3f1.web.app
2. **Test backend connection:**
   - Try creating a vendor
   - Try placing an order
   - Check browser console (F12) for API calls

---

## 🎯 Current Status

### ✅ Completed
- [x] Backend created (`/backend` folder)
- [x] All API endpoints implemented
- [x] Dependencies installed locally
- [x] CORS configured
- [x] Documentation written

### ⏳ Next Steps (Your Action Required)
- [ ] Create GitHub repository
- [ ] Push backend to GitHub
- [ ] Deploy on Render.com
- [ ] Get backend URL
- [ ] Update frontend `.env`
- [ ] Rebuild & redeploy frontend
- [ ] Test live app

---

## 📋 Files Created

```
backend/
├── server.js           # Main Express server (all API endpoints)
├── package.json        # Dependencies (express, cors)
├── .gitignore         # Git ignore rules
├── README.md          # Backend documentation
└── test.js            # API test script

BACKEND_DEPLOYMENT.md   # Detailed deployment guide
```

---

## 🔗 Important Links

### Your App URLs
- **Frontend (Live):** https://festly-6c3f1.web.app
- **Backend (Deploy here):** https://render.com
- **GitHub:** https://github.com (create repo here)

### Documentation
- **Backend API Docs:** `backend/README.md`
- **Deployment Guide:** `BACKEND_DEPLOYMENT.md`
- **This Checklist:** `BACKEND_CHECKLIST.md`

---

## 🐛 Troubleshooting

### "Module not found" error?
```bash
cd backend
npm install
```

### Backend not starting?
```bash
# Check Node version (needs 18+)
node --version

# Try running with logs
cd backend
npm start
```

### Can't push to GitHub?
```bash
# Configure git if first time
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Frontend can't connect to backend?
1. Check `.env` has correct `VITE_API_BASE_URL`
2. Rebuild frontend: `npm run build`
3. Redeploy: `firebase deploy --only hosting`
4. Test backend directly: https://your-backend-url.com/health

### Render deployment failed?
1. Check logs in Render dashboard
2. Verify `package.json` is committed
3. Ensure `npm install` command works locally
4. Check start command is `npm start`

---

## 💡 Pro Tips

### 1. Test Backend Before Deploying
```bash
cd backend
npm start
# Visit: http://localhost:3000
```

### 2. Check Render Logs
- Go to Render dashboard
- Click your service
- View "Logs" tab for errors

### 3. Monitor API Calls
- Open browser DevTools (F12)
- Go to "Network" tab
- Filter by "XHR" or "Fetch"
- See all API requests

### 4. Add Database Later (Optional)
- MongoDB Atlas (free 512MB)
- PostgreSQL on Render (free tier)
- Supabase (free tier)

---

## 📊 Free Tier Limits

### Render.com Free Plan
- ✅ **Cost:** $0/month
- ✅ **Hours:** 750/month
- ✅ **Bandwidth:** 100GB/month
- ⚠️ **Sleep:** After 15 min inactivity (30-60s cold start)
- ✅ **Custom Domain:** Supported
- ✅ **HTTPS:** Automatic

**Perfect for:**
- Development
- Testing
- Small apps
- Portfolio projects

---

## 🎓 Learning Resources

### API Testing
- **Postman:** https://www.postman.com
- **Thunder Client:** VS Code extension
- **cURL:** Built into PowerShell/Terminal

### Express.js
- **Docs:** https://expressjs.com
- **Tutorial:** https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs

### Git & GitHub
- **Git Basics:** https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control
- **GitHub Guide:** https://guides.github.com/activities/hello-world/

---

## ✅ Final Checklist

Before marking this as complete:

- [ ] Backend runs locally (test with `npm start`)
- [ ] Created GitHub repository
- [ ] Pushed code to GitHub
- [ ] Deployed to Render.com
- [ ] Got backend URL from Render
- [ ] Updated frontend `.env` file
- [ ] Rebuilt frontend (`npm run build`)
- [ ] Redeployed frontend (`firebase deploy`)
- [ ] Tested live app works
- [ ] Verified API calls in browser console

---

## 🎉 Success Criteria

**Your app is fully deployed when:**

1. ✅ Frontend loads: https://festly-6c3f1.web.app
2. ✅ Backend responds: https://your-backend-url.com/health
3. ✅ Creating vendors works (data saves)
4. ✅ Placing orders works (data saves)
5. ✅ No errors in browser console

---

## 📞 Need Help?

**Common Questions:**

**Q: Do I need a credit card?**  
A: No! Render free tier requires no credit card.

**Q: Will my data persist?**  
A: No, in-memory storage resets on restart. Add MongoDB Atlas for persistence.

**Q: How long does deployment take?**  
A: 2-3 minutes on Render.

**Q: Can I use a custom domain?**  
A: Yes! Render supports custom domains on free tier.

**Q: What if I exceed free limits?**  
A: Render will notify you. Upgrade costs $7/month for always-on.

---

## 🚀 Ready to Deploy?

1. **Read:** `BACKEND_DEPLOYMENT.md` (detailed guide)
2. **Follow:** Steps 1-4 above
3. **Test:** Your live app
4. **Celebrate:** 🎉 You did it!

**Need help with deployment? Just ask!** 👨‍💻
