# Festly – Complete Event Vendor Platform

A modern, full-stack event vendor marketplace with **Admin**, **Vendor**, and **Customer** portals. Beautiful UI with Tailwind CSS, React Router, and localStorage-based authentication for demo purposes.

---

## 🌟 What's Included

### ✅ Landing Page
- Hero section with CTAs
- Feature highlights
- About section
- Contact information
- Smooth scroll navigation
- Responsive footer

### ✅ Authentication System
- **Login** - Multi-role (Admin/Vendor/Customer)
- **Sign Up** - For Vendors and Customers
- Role-based redirects
- Session persistence with localStorage
- Protected routes

### ✅ Core Dashboards
- Admin Dashboard: Manage users, bulk actions, CSV export
- Vendor Dashboard: Track bookings, respond, manage portfolio
- Customer Dashboard: Discover vendors (list/map), book, review

---

## 🚀 Key Features Implemented

The following advanced features were added to complete the platform end-to-end:

1) Bookings & Confirmations System
- Full booking lifecycle: Pending → Confirmed → Completed → Cancelled
- Vendor actions: Accept / Reject / Mark Complete
- Budget, date, event type, and details captured per booking

2) Ratings & Reviews
- 1–5 star ratings with aggregated vendor average
- Review list with timestamps; one review per completed booking

3) Advanced Search & Filters
- Search across name, service type, and location
- Filters: Service type, rating, and distance radius
- List ↔ Map view toggle

4) Geolocation & Interactive Map
- Customer geolocation (with permission)
- Vendor markers on OpenStreetMap (Leaflet)
- Haversine distance calculation and radius filtering

5) Enhanced Admin Tools
- CSV export for Vendors and Customers
- Bulk delete with multi-select checkboxes
- Global search and quick actions

6) In‑App Notifications
- Bell icon with unread badge and dropdown center
- Auto-notifications on booking create/update/complete and reviews
- Mark read, clear, and per-user filtering (localStorage)

7) Vendor Image Portfolio
- JPG/PNG upload with validation (≤ 2MB)
- Base64 gallery grid with captions, delete, and lightbox viewer

8) Analytics Dashboard (Admin)
- KPIs: Total Revenue, Avg Booking Value, Total Bookings, Total Customers
- Charts: Bookings over time, Popular services, Status mix, Rating distribution

9) Vendor Availability Calendar ✨ NEW
- Interactive month-view calendar for vendors to block/unblock dates
- Real-time availability: Booked (red), Pending (yellow), Blocked (gray), Available (green)
- Customer booking modal enforces availability—unavailable dates are disabled
- Auto-sync: Confirmed/completed bookings automatically show as booked
- Past dates automatically disabled

Quick links to details:
- SUMMARY: `SUMMARY.md`
- Deep-dive: `FEATURES_COMPLETE.md`
- Quick start: `QUICKSTART.md`
- Project wrap-up: `PROJECT_COMPLETE.md`

---

## 🚀 Quick Start

### 1. Install Dependencies
```powershell
cd e:\festly\frontend
npm install
```

### 2. Run Development Server
```powershell
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### 3. Build for Production
```powershell
npm run build
```

---

## 🔑 Demo Credentials

### Admin Login
- **Email:** `admin@festly.com`
- **Password:** `admin123`

### Create New Account
1. Go to Sign Up
2. Register as Vendor or Customer
3. Login with your credentials

---

## 📂 Project Structure

```
festly/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx        # Public home page
│   │   │   ├── Login.jsx              # Multi-role login
│   │   │   ├── SignUpPage.jsx         # User registration
│   │   │   ├── AdminDashboard.jsx     # Admin panel
│   │   │   ├── VendorProfile.jsx      # Vendor profile
│   │   │   └── CustomerProfile.jsx    # Customer profile
│   │   ├── App.jsx                    # Main app + routing
│   │   ├── main.jsx                   # Entry point
│   │   └── index.css                  # Tailwind + styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── functions/                          # Firebase Functions (optional)
├── firebase.json                       # Firebase config
└── README.md
```

---

## 🎯 User Flows

### Customer
1. **Landing** → Sign Up → Customer Dashboard
2. Browse vendors (list or map view) with filters
3. View vendor availability calendar
4. Book vendor on available date → Booking request sent
5. Receive notification when vendor accepts/rejects
6. Leave review after event completion
7. Logout

### Vendor
1. **Landing** → Sign Up → Vendor Profile
2. Edit business info, upload portfolio images
3. Set geolocation coordinates for map display
4. Manage availability calendar (block/unblock dates)
5. Vendor Dashboard → View booking requests
6. Accept/Reject bookings → Mark completed
7. Logout

### Admin
1. **Login** → Admin Dashboard
2. View/Edit/Delete vendors and customers
3. Bulk actions and CSV export
4. View Analytics Dashboard (KPIs and charts)
5. Logout

---

## 💾 Data Storage

All data stored in **browser localStorage**:

- `festly_users` - All registered users
- `festly_current_user` - Current session
- `festly_bookings` - All booking records
- `festly_reviews` - Customer reviews for vendors
- `festly_notifications` - In-app notification queue
- `festly_availability` - Vendor availability blocks (manual)

### User Schema
```javascript
{
  id: Number,
  name: String,
  email: String,
  password: String,          // Plain text (demo only!)
  role: 'admin' | 'vendor' | 'customer',
  phone: String,
  address: String,
  createdAt: ISO String,
  // Vendor fields
  serviceType: String,
  rating: Number,
  ordersCompleted: Number,
  latitude: Number,          // For map location
  longitude: Number,         // For map location
  portfolio: Array,          // Base64 image gallery
  // Customer fields
  purchases: Array
}
```

### Booking Schema
```javascript
{
  id: Number,
  customerId: Number,
  customerName: String,
  vendorId: Number,
  vendorName: String,
  eventDate: 'YYYY-MM-DD',
  eventType: String,
  budget: String,
  location: String,
  details: String,
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled',
  createdAt: ISO String
}
```

### Availability Schema
```javascript
{
  [vendorId]: {
    'YYYY-MM-DD': 'blocked'  // Manually blocked by vendor
  }
}
// Note: Booked dates are computed from bookings (confirmed/completed status)
```

---

## 🛠️ Tech Stack

**Frontend**
- React 19 + Vite 7
- React Router v7
- Tailwind CSS v3
- Lucide React (icons)

**Backend (Optional)**
- Node.js + Express (in `functions/`)
- Firebase Admin SDK
- Firebase Functions + Hosting

**Database (Optional)**
- Firestore (for production)
- localStorage (for demo)

---

## 🎨 Design System

### Colors
- **Primary:** Purple/Pink gradients (`from-purple-600 to-pink-600`)
- **Accents:** Blue, Green, Amber
- **Background:** Light purple/pink/blue gradients

### Components
- Gradient cards with hover effects
- Rounded-xl layouts
- Shadow-xl depth
- Smooth transitions
- Lucide icons throughout

---

## 📋 Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Landing page |
| `/login` | Public | Multi-role login |
| `/signup` | Public | Registration |
| `/admin-dashboard` | Admin | Manage users |
| `/vendor-profile` | Vendor | Edit vendor profile |
| `/vendor-dashboard` | Vendor | Manage bookings, notifications, portfolio |
| `/customer-profile` | Customer | Edit customer profile |
| `/customer-dashboard` | Customer | Discover vendors (list/map), book, review |
| `/analytics` | Admin | KPIs and charts |

---

## ⚠️ Security Notice

**This is a demo/development setup:**
- Passwords stored in **plain text** in localStorage
- No backend validation
- No encryption
- **NOT production-ready**

### For Production:
- [ ] Use a real backend (Node.js/Firebase)
- [ ] Hash passwords (bcrypt)
- [ ] Use JWT or session cookies
- [ ] Enable HTTPS
- [ ] Add CSRF protection
- [ ] Implement rate limiting
- [ ] Validate inputs server-side

---

## 🚧 Roadmap

**Phase 1: Core (✅ Complete)**
- [x] Landing page
- [x] Multi-role login/signup
- [x] Admin dashboard
- [x] Vendor profile
- [x] Customer profile
- [x] localStorage auth

**Phase 2: Backend Integration**
- [ ] Connect to Firebase/API
- [ ] Real authentication
- [ ] Password hashing
- [ ] Email verification

**Phase 3: Features**
- [x] Vendor search & filters
- [x] Booking system
- [ ] Payment integration
- [x] Reviews & ratings
- [x] Image uploads (portfolio)
- [x] Geolocation & map view
- [x] In-app notifications
- [ ] Real-time chat

**Phase 4: Polish**
- [ ] Email notifications (email/SMS)
- [x] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] SEO optimization

---

## 🐛 Known Issues

- No backend - all data in localStorage
- Passwords not encrypted
- No real-time updates
- Session lost on cache clear
- No image upload functionality

---

## 📖 Documentation

- **USAGE_GUIDE.md** - Detailed usage instructions
- **firebase.json** - Hosting & Functions config
- **functions/index.js** - Backend API (optional)

---

## 🤝 Contributing

This is a demo/learning project. Feel free to:
- Fork and experiment
- Add features
- Connect to a real backend
- Submit issues/PRs

---

## 📝 License

MIT License - Free to use for learning and demo purposes.

---

## 🎉 Credits

**Built with:**
- React + Vite
- Tailwind CSS
- Lucide Icons
- React Router
- Firebase (optional)

**Developed by:** GitHub Copilot + AI assistance

---

**Ready to run! Start with `npm run dev` in the frontend folder.** 🚀
