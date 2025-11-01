import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Calendar, DollarSign, MapPin, CheckCircle, X, Clock, Package, Star, Mail, Phone } from 'lucide-react';
import NotificationCenter from '../components/NotificationCenter';
import { createNotification } from '../utils/notifications';
import { api } from '../shared/api';

export default function VendorDashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = React.useState(null);
  const [bookings, setBookings] = React.useState([]);
  const [reviews, setReviews] = React.useState([]);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState('');

  React.useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem('festly_user') || localStorage.getItem('festly_current_user') || 'null'
    );
    if (!user || user.role !== 'vendor') {
      navigate('/login');
      return;
    }
    setCurrentUser(user);
    // Load bookings for this vendor from backend - pass the user object directly
    loadBookings(user);
    loadReviews();
  }, [navigate]);

  const loadBookings = async (user) => {
    try {
      if (!user?.id && !user?.name && !user?.email) return;
      const params = new URLSearchParams();
      if (user.id) params.append('vendorId', user.id);
      if (user.name) params.append('vendorName', user.name);
      if (user.email) params.append('vendorEmail', user.email);
      console.log('[Vendor Dashboard] Loading bookings with params:', params.toString());
      const res = await api.get(`/vendor/orders?${params.toString()}`);
      console.log('[Vendor Dashboard] API response:', res);
      setBookings(res?.data || []);
    } catch (err) {
      console.error('[Vendor Dashboard] Error loading bookings:', err);
      // fallback to localStorage if API fails
      const allBookings = JSON.parse(localStorage.getItem('festly_bookings') || '[]');
      setBookings(allBookings);
    }
  };

  const loadReviews = () => {
    const allReviews = JSON.parse(localStorage.getItem('festly_reviews') || '[]');
    setReviews(allReviews);
  };

  const handleLogout = () => {
    localStorage.removeItem('festly_token');
    localStorage.removeItem('festly_user');
    localStorage.removeItem('festly_current_user');
    navigate('/');
  };

  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      if (newStatus === 'confirmed') {
        await api.post('/vendor/orders/accept', { 
          orderId: bookingId, 
          vendorId: currentUser.id, 
          vendorName: currentUser.name, 
          vendorEmail: currentUser.email,
          vendorPhone: currentUser.phone
        });
      } else if (newStatus === 'completed') {
        await api.post('/vendor/orders/complete', {
          orderId: bookingId,
          vendorId: currentUser.id,
          vendorName: currentUser.name,
          vendorEmail: currentUser.email
        });
      }
      await loadBookings(currentUser);
      setSuccessMessage(`Booking ${newStatus}!`);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      alert('Failed to update booking status.');
    }
  };

  if (!currentUser) return null;

  console.log('[Vendor Dashboard] Current user:', currentUser);
  console.log('[Vendor Dashboard] All bookings:', bookings);

  // Include legacy orders that only stored vendorName (no vendorId)
  const myBookings = bookings.filter(b => {
    const byId = b.vendorId === currentUser.id;
    const byName = b.vendorName && currentUser?.name && b.vendorName.toLowerCase().trim() === currentUser.name.toLowerCase().trim();
    console.log('[Vendor Dashboard] Checking booking:', b.id, 'byId:', byId, 'byName:', byName, 'vendorName:', b.vendorName, 'currentName:', currentUser.name);
    return byId || byName;
  });
  // Derive reviews from bookings with reviewRating
  const myReviews = bookings
    .filter(b => (b.vendorId === currentUser.id || (b.vendorName && b.vendorName.toLowerCase().trim() === currentUser.name.toLowerCase().trim())) && b.reviewRating)
    .map(b => ({
      id: b.id,
      vendorId: b.vendorId,
      customerId: b.customerId,
      customerName: b.customerName,
      rating: Number(b.reviewRating),
      comment: b.reviewComment || '',
      createdAt: b.createdAt,
    }));
  const avgRating = myReviews.length > 0
    ? myReviews.reduce((sum, r) => sum + Number(r.rating), 0) / myReviews.length
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full">
                <h1 className="text-xl font-bold">Festly</h1>
              </div>
            </Link>
            <span className="text-gray-600">Vendor Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/vendor-profile" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
              My Profile
            </Link>
            <NotificationCenter userId={currentUser.id} />
            <div className="text-right">
              <p className="font-medium text-gray-800">{currentUser.name}</p>
              <p className="text-sm text-gray-500">{currentUser.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-lg flex items-center justify-center gap-2 animate-pulse">
            <CheckCircle size={24} />
            <span className="font-medium">{successMessage}</span>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">Total Bookings</p>
                <h3 className="text-3xl font-bold">{myBookings.length}</h3>
              </div>
              <Package size={40} className="text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 mb-1">Pending</p>
                <h3 className="text-3xl font-bold">{myBookings.filter(b => b.status === 'pending').length}</h3>
              </div>
              <Clock size={40} className="text-yellow-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 mb-1">Completed</p>
                <h3 className="text-3xl font-bold">{myBookings.filter(b => b.status === 'completed').length}</h3>
              </div>
              <CheckCircle size={40} className="text-green-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 mb-1">Avg Rating</p>
                <h3 className="text-3xl font-bold">{avgRating.toFixed(1)} ⭐</h3>
              </div>
              <Star size={40} className="text-purple-200" />
            </div>
          </div>
        </div>

        {/* Booking Requests */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Booking Requests
          </h3>
          
          {/* Pending Bookings */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Pending ({myBookings.filter(b => b.status === 'pending').length})</h4>
            <div className="space-y-4">
              {myBookings.filter(b => b.status === 'pending').length === 0 ? (
                <p className="text-center py-4 text-gray-500">No pending requests</p>
              ) : (
                myBookings.filter(b => b.status === 'pending').map(booking => (
                  <BookingRequestCard
                    key={booking.id}
                    booking={booking}
                    onAccept={() => updateBookingStatus(booking.id, 'confirmed')}
                    onReject={() => updateBookingStatus(booking.id, 'cancelled')}
                  />
                ))
              )}
            </div>
          </div>

          {/* Confirmed Bookings */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Confirmed ({myBookings.filter(b => b.status === 'confirmed').length})</h4>
            <div className="space-y-4">
              {myBookings.filter(b => b.status === 'confirmed').length === 0 ? (
                <p className="text-center py-4 text-gray-500">No confirmed bookings</p>
              ) : (
                myBookings.filter(b => b.status === 'confirmed').map(booking => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onComplete={() => updateBookingStatus(booking.id, 'completed')}
                  />
                ))
              )}
            </div>
          </div>

          {/* Completed Bookings */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Completed ({myBookings.filter(b => b.status === 'completed').length})</h4>
            <div className="space-y-4">
              {myBookings.filter(b => b.status === 'completed').length === 0 ? (
                <p className="text-center py-4 text-gray-500">No completed bookings yet</p>
              ) : (
                myBookings.filter(b => b.status === 'completed').map(booking => (
                  <BookingCard key={booking.id} booking={booking} />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Customer Reviews ({myReviews.length})
          </h3>
          <div className="space-y-4">
            {myReviews.length === 0 ? (
              <p className="text-center py-8 text-gray-500">No reviews yet</p>
            ) : (
              myReviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingRequestCard({ booking, onAccept, onReject }) {
  return (
    <div className="border-2 border-yellow-200 rounded-lg p-4 bg-yellow-50">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-bold text-gray-800">{booking.customerName}</h4>
          <p className="text-sm text-gray-600">{booking.eventType}</p>
        </div>
        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
          Pending
        </span>
      </div>
      <div className="space-y-2 text-sm text-gray-700 mb-4">
        <p className="flex items-center gap-2">
          <Calendar size={14} />
          {booking.eventDate}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={14} />
          {booking.location}
        </p>
        {booking.budget && (
          <p className="flex items-center gap-2">
            <DollarSign size={14} />
            {booking.budget}
          </p>
        )}
          {(booking.customerEmail || booking.customerPhone) && (
            <div className="mt-2 pt-2 border-t border-yellow-300">
              <p className="font-semibold text-gray-700 mb-1">Customer Contact:</p>
              {booking.customerEmail && (
                <p className="flex items-center gap-2">
                  <Mail size={14} />
                  {booking.customerEmail}
                </p>
              )}
              {booking.customerPhone && (
                <p className="flex items-center gap-2">
                  <Phone size={14} />
                  {booking.customerPhone}
                </p>
              )}
            </div>
          )}
        {booking.details && (
          <p className="text-gray-600 mt-2 p-2 bg-white rounded">{booking.details}</p>
        )}
      </div>
      <div className="flex gap-2">
        <button
          onClick={onAccept}
          className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle size={18} />
          Accept
        </button>
        <button
          onClick={onReject}
          className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <X size={18} />
          Reject
        </button>
      </div>
    </div>
  );
}

function BookingCard({ booking, onComplete }) {
  const statusColors = {
    confirmed: 'border-blue-200 bg-blue-50',
    completed: 'border-green-200 bg-green-50',
    cancelled: 'border-red-200 bg-red-50'
  };

  const statusBadgeColors = {
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  return (
    <div className={`border-2 rounded-lg p-4 ${statusColors[booking.status]}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-bold text-gray-800">{booking.customerName}</h4>
          <p className="text-sm text-gray-600">{booking.eventType}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadgeColors[booking.status]}`}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </div>
      <div className="space-y-2 text-sm text-gray-700 mb-4">
        <p className="flex items-center gap-2">
          <Calendar size={14} />
          {booking.eventDate}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={14} />
          {booking.location}
        </p>
        {booking.budget && (
          <p className="flex items-center gap-2">
            <DollarSign size={14} />
            {booking.budget}
          </p>
        )}
      </div>
      {booking.status === 'confirmed' && onComplete && (
        <button
          onClick={onComplete}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle size={18} />
          Mark as Completed
        </button>
      )}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="border-2 border-gray-200 rounded-lg p-4 bg-gradient-to-br from-white to-purple-50">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h4 className="font-bold text-gray-800">{review.customerName}</h4>
          <div className="flex items-center gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
              />
            ))}
          </div>
        </div>
        <span className="text-xs text-gray-500">
          {new Date(review.createdAt).toLocaleDateString()}
        </span>
      </div>
      <p className="text-gray-700 text-sm">{review.comment}</p>
    </div>
  );
}
