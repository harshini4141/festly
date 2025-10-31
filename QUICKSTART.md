# 🚀 Festly - Quick Start Guide

## Prerequisites
- Node.js 20.17.0+ (20.19+ recommended)
- npm 10.9.0+
- Modern web browser

## Installation

### 1. Install Dependencies
```bash
cd e:\festly\frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Server will start at: `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```
Output: `frontend/dist/` directory

---

## 🔑 Demo Credentials

### Admin
- **Email:** admin@festly.com
- **Password:** admin123
- **Access:** Admin Dashboard, Analytics

### Test Vendor
Create new account via Sign Up page:
- **Role:** Vendor
- **Features:** Booking management, Reviews, Portfolio upload

### Test Customer
Create new account via Sign Up page:
- **Role:** Customer
- **Features:** Vendor search, Map view, Bookings, Reviews

---

## 📱 Feature Access

### Customer Dashboard (`/customer-dashboard`)
- ✅ Browse vendors (List & Map view)
- ✅ Search & filters (service, location, rating, radius)
- ✅ Send booking requests
- ✅ View "My Bookings"
- ✅ Leave reviews on completed bookings
- ✅ Notifications

### Vendor Dashboard (`/vendor-dashboard`)
- ✅ View booking requests
- ✅ Accept/Reject bookings
- ✅ Mark bookings as completed
- ✅ View customer reviews
- ✅ Notifications

### Vendor Profile (`/vendor-profile`)
- ✅ Edit business info
- ✅ Upload portfolio images (max 2MB, JPG/PNG)
- ✅ Add captions to images
- ✅ Set geolocation (lat/lng)

### Admin Dashboard (`/admin-dashboard`)
- ✅ View all users (vendors & customers)
- ✅ Search users
- ✅ Edit/Delete users
- ✅ Bulk delete
- ✅ Export to CSV
- ✅ Access to Analytics

### Analytics (`/analytics`)
- ✅ Revenue KPIs
- ✅ Bookings over time chart
- ✅ Service type distribution
- ✅ Booking status pie chart
- ✅ Rating distribution

---

## 🗺️ Using Map View

### Enable Geolocation:
1. Log in as Vendor
2. Go to Vendor Profile
3. Click "Edit Profile"
4. Scroll down to Latitude/Longitude fields
5. Enter coordinates (e.g., Delhi: 28.6139, 77.2090)
6. Click "Save Profile"

### View on Map (Customer):
1. Log in as Customer
2. Go to Customer Dashboard
3. Click "Map" button (top right of vendor section)
4. Adjust radius filter (5-100 km)
5. Click markers to see vendor info
6. Click "Book Now" in popup to book

**Sample Coordinates:**
- Delhi: 28.6139, 77.2090
- Mumbai: 19.0760, 72.8777
- Bangalore: 12.9716, 77.5946
- Kolkata: 22.5726, 88.3639

---

## 📝 Creating a Booking

### As Customer:
1. Navigate to Customer Dashboard
2. Browse vendors or use filters
3. Click "Book Now" on vendor card (or map popup)
4. Fill booking form:
   - Event Date
   - Event Type (Wedding, Birthday, etc.)
   - Budget
   - Location
   - Additional Details
5. Click "Send Booking Request"
6. Check notifications for updates

### As Vendor:
1. Receive notification (bell icon)
2. Go to Vendor Dashboard
3. See "Pending" booking requests
4. Click "Accept" to confirm or "Reject" to cancel
5. For confirmed bookings, click "Mark as Completed" when done
6. Customer will receive notification

---

## ⭐ Leaving a Review

### Requirements:
- Must be a customer
- Booking must be marked "Completed"
- No existing review for that vendor

### Steps:
1. Go to Customer Dashboard
2. Scroll to "My Bookings" section
3. Find completed booking
4. Click "Leave a Review" button
5. Select star rating (1-5)
6. Write comment
7. Click "Submit Review"

Review will appear on vendor's dashboard and update their average rating.

---

## 📤 Uploading Portfolio Images

### As Vendor:
1. Go to Vendor Profile
2. Click "Edit Profile"
3. Scroll to "Portfolio Gallery"
4. Click "Upload Image"
5. Select JPG or PNG (max 2MB)
6. Image appears in gallery
7. Hover over image to:
   - Add caption (text input at bottom)
   - Delete image (trash icon)
8. Click image to view in lightbox
9. Click "Save Profile" to persist

---

## 📊 Viewing Analytics

### Admin Only:
1. Log in as admin
2. Click "Analytics" link in header
3. View KPIs:
   - Total Revenue
   - Avg Booking Value
   - Total Customers
   - Total Bookings
4. Analyze charts:
   - Bookings over time
   - Popular services
   - Booking status distribution
   - Rating distribution
5. Check quick stats at bottom

---

## 📥 Exporting Data (CSV)

### Admin Dashboard:
1. Log in as admin
2. Go to Admin Dashboard
3. Click "Export CSV" button:
   - For vendors table → `vendors.csv`
   - For customers table → `customers.csv`
4. File downloads automatically
5. Open in Excel/Google Sheets

**CSV Includes:**
- **Vendors:** ID, Name, Email, Phone, Service Type, Address, Rating, Orders Completed, Created Date
- **Customers:** ID, Name, Email, Phone, Address, Created Date

---

## 🔔 Notifications

### Viewing Notifications:
1. Click bell icon in header
2. Red badge shows unread count
3. Dropdown shows all notifications
4. Click notification to view details
5. Use buttons to:
   - Mark as read (checkmark)
   - Clear/delete (X)
6. "Mark all as read" button at top

### Notification Types:
- 🔵 **Booking** - Booking status updates
- 🟡 **Review** - New reviews received
- 🔴 **Alert** - Important alerts
- ⚪ **Info** - General information

---

## 🔍 Search & Filters

### Customer Dashboard:
1. Use search bar for quick text search
2. Click "Filters" button to expand
3. Set filters:
   - **Service Type:** Dropdown of 7 types
   - **Location:** City or area name
   - **Min Rating:** 3+, 4+, 4.5+ stars
   - **Radius:** 5-100 km (requires geolocation)
4. Click "Clear Filters" to reset
5. Toggle "List" vs "Map" view

### Admin Dashboard:
1. Use search bar to find users
2. Searches by name or email
3. Real-time filtering

---

## 🗑️ Bulk Delete (Admin)

1. Go to Admin Dashboard
2. Click checkboxes next to users to delete
3. "Delete Selected (X)" button appears
4. Click button
5. Confirm deletion in dialog
6. Selected users removed

**Note:** Cannot delete admin accounts through bulk delete.

---

## 🛠️ Troubleshooting

### Map not showing?
- Check if vendor has lat/lng coordinates set
- Allow browser location access
- Verify internet connection (needs OpenStreetMap tiles)

### Image upload failed?
- Check file size (must be < 2MB)
- Use only JPG or PNG format
- Try compressing image before upload

### Notifications not appearing?
- Check if bell icon has badge
- Click bell to open dropdown
- Ensure localStorage not cleared
- Notifications created on booking actions

### CSV export empty?
- Create some users first (vendors/customers)
- Sign up new accounts via Sign Up page
- Export only works if users exist

### Analytics shows zero?
- Create some bookings first
- Book vendors as customer
- Vendors must confirm bookings
- Wait for completed bookings for revenue data

---

## 📱 Browser Compatibility

**Supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Features requiring permissions:**
- Geolocation (for map radius filter)
- File upload (for portfolio images)

---

## 💾 Data Persistence

All data stored in browser `localStorage`:
- `festly_users` - User accounts
- `festly_current_user` - Active session
- `festly_bookings` - All bookings
- `festly_reviews` - All reviews
- `festly_notifications` - All notifications

**To reset app:**
1. Open browser console (F12)
2. Go to Application → Local Storage
3. Clear all `festly_*` keys
4. Refresh page
5. Admin account will be recreated

---

## 🎨 UI Tips

### Dark Mode:
Not currently supported (planned for future)

### Mobile View:
- Fully responsive design
- Filter panel becomes drawer on mobile
- Map adjusts to screen size
- Touch-friendly buttons and controls

### Keyboard Shortcuts:
- `Enter` in search bar → Apply search
- `Esc` in modals → Close modal
- `Tab` → Navigate form fields

---

## 📞 Support

For issues or questions:
1. Check `FEATURES_COMPLETE.md` for detailed docs
2. Review `USAGE_GUIDE.md` for user flows
3. Check browser console for errors
4. Verify localStorage has data

---

## 🎉 Next Steps

1. **Customize:**
   - Update colors in Tailwind config
   - Add your logo in header
   - Modify service types list

2. **Deploy:**
   - Run `npm run build`
   - Upload `dist/` to hosting (Vercel, Netlify, Firebase)
   - Configure routes for SPA

3. **Extend:**
   - Add backend API
   - Integrate payment gateway
   - Add email notifications
   - Implement chat feature

---

## ✅ Feature Checklist

Use this to explore all features:

**Customer:**
- [ ] Sign up with customer role
- [ ] Browse vendors in list view
- [ ] Switch to map view
- [ ] Use search and filters
- [ ] Book a vendor
- [ ] Check notifications
- [ ] View booking in "My Bookings"
- [ ] Leave a review on completed booking

**Vendor:**
- [ ] Sign up with vendor role
- [ ] Edit profile with service type
- [ ] Add lat/lng coordinates
- [ ] Upload portfolio images
- [ ] Add captions to images
- [ ] Receive booking notification
- [ ] Accept/reject booking
- [ ] Mark booking complete
- [ ] View customer reviews

**Admin:**
- [ ] Log in with admin credentials
- [ ] Search for users
- [ ] Edit user information
- [ ] Delete a user
- [ ] Bulk select and delete
- [ ] Export vendors CSV
- [ ] Export customers CSV
- [ ] View analytics dashboard
- [ ] Check all KPIs and charts

---

**Happy Festing! 🎊**
