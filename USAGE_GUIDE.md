# Festly - Complete Multi-Role Event Vendor Platform

A modern, full-featured event vendor marketplace with separate interfaces for Admin, Vendors, and Customers. Built with React, Tailwind CSS, and localStorage for demo/development purposes.

## 🎯 Features Implemented

### Landing Page
- **Hero Section** with statistics and call-to-action buttons
- **Features Section** highlighting platform benefits
- **About Section** with platform information
- **Contact Section** with email, phone, and location
- **Responsive Navigation** with smooth scrolling
- **Beautiful Footer** with quick links

### Authentication System
- **Multi-Role Login** (Admin/Vendor/Customer)
- **Sign Up** for Vendors and Customers
- **localStorage-based** authentication
- **Session persistence** across page reloads
- **Role-based redirects** after login
- **Protected routes** for each user type

### Admin Dashboard
- View all registered **Vendors** and **Customers**
- **Edit user information** (name, email, phone, address)
- **Delete users** with confirmation
- **Statistics cards** showing total users, vendors, customers
- **Responsive table** layout with action buttons

### Vendor Profile Page
- **View and edit** business information
- Manage **service type** (Decorator, Caterer, Baker, etc.)
- Update **contact details** (email, phone, address)
- View **rating** and **orders completed** stats
- **Edit mode** with save/cancel functionality

### Customer Profile Page
- **View and edit** personal information
- Update **contact details**
- View **purchase history** (bookings)
- **Edit mode** with save/cancel functionality
- Clean, intuitive interface

## 🚀 Quick Start

### Run Development Server
```powershell
cd e:\festly\frontend
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### Build for Production
```powershell
cd e:\festly\frontend
npm run build
```

## 🔑 Demo Credentials

### Admin Login
- **Email:** admin@festly.com
- **Password:** admin123
- **Access:** Full platform management

### Test Flow
1. Sign up as a **Vendor** or **Customer**
2. Login with your new credentials
3. Explore your profile page
4. Login as **Admin** to manage all users

## 📁 Project Structure

```
frontend/src/
├── pages/
│   ├── LandingPage.jsx      # Home page with hero, features, about, contact
│   ├── Login.jsx             # Multi-role login (Admin/Vendor/Customer)
│   ├── SignUpPage.jsx        # Registration for Vendor/Customer
│   ├── AdminDashboard.jsx    # Admin panel to manage users
│   ├── VendorProfile.jsx     # Vendor profile management
│   └── CustomerProfile.jsx   # Customer profile management
├── App.jsx                   # Main app with routing and localStorage init
├── index.css                 # Tailwind CSS + global styles
└── main.jsx                  # React entry point
```

## 🎨 Design Features

- **Gradient backgrounds** (`from-purple-600 to-pink-600`)
- **Lucide React icons** throughout
- **Responsive layouts** (mobile-first design)
- **Smooth transitions** and hover effects
- **Clean card-based** UI components
- **Modern color palette** (purple, pink, blue)
- **Accessible forms** with proper labels

## 🔄 User Flows

### Customer Journey
1. Land on homepage → Click "Sign Up"
2. Register as Customer
3. Redirected to Customer Profile
4. Edit profile, view purchase history
5. Logout → Return to landing page

### Vendor Journey
1. Land on homepage → Click "Sign Up"
2. Register as Vendor
3. Redirected to Vendor Profile
4. Edit business info, service type, contact
5. Logout → Return to landing page

### Admin Journey
1. Login with admin credentials
2. View Admin Dashboard
3. See all vendors and customers
4. Edit or delete user accounts
5. Logout → Return to landing page

## 💾 Data Storage

All data is stored in **localStorage** for demo purposes:

- **`festly_users`** - Array of all users (admin, vendors, customers)
- **`festly_current_user`** - Currently logged-in user session

### User Object Structure
```javascript
{
  id: Number,
  name: String,
  email: String,
  password: String,
  role: 'admin' | 'vendor' | 'customer',
  phone: String,
  address: String,
  createdAt: ISO Date String,
  // Vendor-specific
  serviceType: String,
  rating: Number,
  ordersCompleted: Number,
  // Customer-specific
  purchases: Array
}
```

## 🛡️ Security Notes

⚠️ **For Development/Demo Only**
- Passwords stored in plain text in localStorage
- No backend validation
- No encryption
- No CSRF protection

For production, implement:
- Backend API with proper authentication
- Password hashing (bcrypt)
- JWT tokens or session cookies
- HTTPS
- Input sanitization
- Rate limiting

## 🎯 Navigation Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Landing page |
| `/login` | Public | Login page |
| `/signup` | Public | Sign up page |
| `/admin-dashboard` | Admin only | Admin panel |
| `/vendor-profile` | Vendor only | Vendor profile |
| `/customer-profile` | Customer only | Customer profile |

## ✨ Key Technologies

- **React 19** - UI library
- **React Router v7** - Client-side routing
- **Tailwind CSS v3** - Utility-first styling
- **Lucide React** - Beautiful icons
- **Vite v7** - Build tool
- **localStorage** - Client-side data persistence

## 🎨 Color Scheme

- **Primary Purple:** `from-purple-600 to-pink-600`
- **Accent Pink:** `from-pink-500 to-pink-600`
- **Info Blue:** `from-blue-500 to-blue-600`
- **Success Green:** `from-green-500 to-emerald-500`
- **Background:** `from-purple-50 via-pink-50 to-blue-50`

## 📝 TODO for Production

- [ ] Connect to Firebase/Backend API
- [ ] Implement real authentication (JWT/OAuth)
- [ ] Add password reset functionality
- [ ] Implement search and filters
- [ ] Add vendor booking system
- [ ] Integrate payment gateway
- [ ] Add email notifications
- [ ] Implement real-time chat
- [ ] Add image uploads
- [ ] Create vendor dashboard with analytics

## 🐛 Known Limitations

- No backend - all data in localStorage
- No real-time updates
- No image uploads
- No payment processing
- No email notifications
- Session data cleared on browser cache clear

## 📄 License

MIT License - Feel free to use for learning/demo purposes

---

**Built with ❤️ using React + Tailwind CSS**
