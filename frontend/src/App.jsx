import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/Login.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import VendorProfile from './pages/VendorProfile.jsx'
import CustomerProfile from './pages/CustomerProfile.jsx'
import CustomerDashboard from './pages/CustomerDashboardNew.jsx'
import VendorDashboard from './pages/VendorDashboardNew.jsx'
import AnalyticsPage from './pages/AnalyticsPage.jsx'

function App() {
  const [isInitialized, setIsInitialized] = React.useState(false)

  // Initialize default admin account on first load
  React.useEffect(() => {
    const users = JSON.parse(localStorage.getItem('festly_users') || '[]')
    
    // Add default admin if not exists
    if (!users.some(u => u.role === 'admin')) {
      const adminUser = {
        id: 1,
        name: 'Admin',
        email: 'admin@festly.com',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString()
      }
      users.push(adminUser)
      localStorage.setItem('festly_users', JSON.stringify(users))
    }

    setIsInitialized(true)
  }, [])

  if (!isInitialized) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/vendor-profile" element={<VendorProfile />} />
        <Route path="/vendor-dashboard" element={<VendorDashboard />} />
        <Route path="/customer-profile" element={<CustomerProfile />} />
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
