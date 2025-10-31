# Project Tech Summary

## Tech stack and database
- Frontend
  - React 19 (Vite 7), Tailwind CSS, React Router 7
  - Lucide icons, Leaflet + react-leaflet (maps), Recharts (charts)
  - Deployed on Firebase Hosting
- Backend
  - Node.js + Express API (free-host friendly), JSON + CORS middleware
  - REST endpoints: POST/GET /api/vendors, POST/GET /api/orders, GET /api/vendors/match
  - Firebase Functions Express app scaffolded (not deployed due to billing)
- Data layer
  - Demo: browser localStorage (users, vendors, bookings, reviews, availability)
  - Backend mode: in-memory store (can swap to MongoDB Atlas or Firestore)
  - Firestore: project configured, security rules deployed; not used at runtime without billing

## How customers connect to vendors
- Discovery & filters (CustomerDashboard)
  - Search by name/service/location, multi-select Service Types, min rating
  - List/Map toggle with Leaflet; optional vendor lat/lng from Vendor Profile
  - Matching supports both vendor.serviceTypes (array) and legacy vendor.serviceType (string)
- Booking flow
  - "Book Now" modal → date picker respects vendor availability and existing bookings
  - Booking stored (localStorage) + in-app notification to vendor
  - Status tracking (pending/confirmed/completed) and post-completion reviews update vendor rating
- Vendor side
  - VendorProfile: edit details, multi-service selection (checkbox grid)
  - Portfolio Gallery: multi-image upload (drag & drop, multiple files, captions, delete), modal viewer
  - Availability component to block dates customers can’t book

## AI tools used and how
- GitHub Copilot in VS Code
  - Scaffolding: Express server, endpoints, test harness, deploy notes
  - Frontend features: multi-image gallery, multi-service selector, filter refactor, UI polish
  - Firebase setup guidance: firebase.json fixes, Hosting target, Firestore rules deploy
  - Safety refactors: backward compat between serviceType and serviceTypes, validation/guards

## Challenges and resolutions
- Firestore/Functions require billing
  - Kept Hosting free; added Express backend and local demo storage; deployed rules but avoided runtime dependency
- Node.js engine warning (Vite needs ≥20.19 or 22.12; machine had 20.17)
  - Builds still succeed; recommend upgrading Node to silence warning and ensure future compatibility
- Hosting path mismatch
  - Fixed firebase.json to use "frontend/dist" at project root
- Data model evolution (single → multi service types)
  - Introduced serviceTypes array with backward-compatible display/filtering
- Portfolio storage limits in localStorage
  - Added validations (≤5MB, image types) and documented future migration to cloud storage

## Optional next steps
- Persist data: plug in MongoDB Atlas or enable Firestore billing; set VITE_API_BASE_URL for frontend
- Move portfolio images to Firebase Storage or backend + CDN
- Upgrade Node to 22.x LTS (or ≥20.19)