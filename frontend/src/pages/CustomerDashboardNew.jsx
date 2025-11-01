import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Search, Filter, MapPin, Star, Phone, Mail, Calendar, DollarSign, X, ShoppingBag, Clock, CheckCircle, Package, Map as MapIcon, List } from 'lucide-react';
import MapView from '../components/MapView';
import NotificationCenter from '../components/NotificationCenter';
import { createNotification } from '../utils/notifications';
import DateCalendar from '../components/Calendar.jsx';
import { api } from '../shared/api';

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = React.useState(null);
  const [vendors, setVendors] = React.useState([]);
  const [bookings, setBookings] = React.useState([]);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [showBookingModal, setShowBookingModal] = React.useState(false);
  const [selectedVendor, setSelectedVendor] = React.useState(null);
  const [showReviewModal, setShowReviewModal] = React.useState(false);
  const [selectedBooking, setSelectedBooking] = React.useState(null);
  const [reviewForm, setReviewForm] = React.useState({
    rating: 5,
    comment: ''
  });

  // Search and filters
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filters, setFilters] = React.useState({
    serviceTypes: [],
    location: '',
    minRating: 0,
    maxPrice: '',
    minPrice: '',
    availableDate: ''
  });
  const [showFilters, setShowFilters] = React.useState(false);
  const [viewMode, setViewMode] = React.useState('list'); // 'list' or 'map'
  const [userLocation, setUserLocation] = React.useState(null);

  // Booking form
  const [bookingForm, setBookingForm] = React.useState({
    eventDate: '',
    eventType: '',
    budget: '',
    details: '',
    location: ''
  });

  React.useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem('festly_user') || localStorage.getItem('festly_current_user') || 'null'
    );
    if (!user || user.role !== 'customer') {
      navigate('/login');
      return;
    }
    setCurrentUser(user);
    loadVendors();
    loadBookings(user);
    getUserLocation();
  }, [navigate]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          console.log('Location access denied');
          // Default to Delhi if location access denied
          setUserLocation({ lat: 28.6139, lng: 77.2090 });
        }
      );
    } else {
      setUserLocation({ lat: 28.6139, lng: 77.2090 });
    }
  };

  const loadVendors = async () => {
    try {
      const res = await api.get('/vendors');
      const list = (res?.data || []).map(v => ({
        id: v.id,
        name: v.name,
        email: v.contact?.email || '',
        role: 'vendor',
        phone: v.contact?.phone || '',
        address: v.location || '',
        serviceType: v.serviceType,
        rating: v.rating || 0,
        ordersCompleted: v.ordersCompleted || 0,
        createdAt: v.createdAt,
      }));
      setVendors(list);
    } catch (err) {
      console.error('Failed to load vendors from API, falling back to localStorage', err);
      const allUsers = JSON.parse(localStorage.getItem('festly_users') || '[]');
      const vendorUsers = allUsers.filter(u => u.role === 'vendor');
      setVendors(vendorUsers);
    }
  };

  const loadBookings = async (user) => {
    try {
      if (!user?.id) return;
      // Fetch bookings for this customer from backend
      const res = await api.get('/orders');
      const all = (res?.data || []).filter(b => b.customerId === user.id);
      console.log('[Customer Dashboard] Loaded bookings:', all);
      setBookings(all);
    } catch (err) {
      console.error('[Customer Dashboard] Failed to load bookings:', err);
      // fallback to localStorage if API fails
      const allBookings = JSON.parse(localStorage.getItem('festly_bookings') || '[]');
      setBookings(allBookings);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('festly_token');
    localStorage.removeItem('festly_user');
    localStorage.removeItem('festly_current_user');
    navigate('/');
  };

  const handleBookVendor = (vendor) => {
    setSelectedVendor(vendor);
    setShowBookingModal(true);
  };

  const submitBooking = async (e) => {
    e.preventDefault();
    if (!bookingForm.eventDate || disabledDatesForSelectedVendor.has(bookingForm.eventDate)) {
      alert('Please select an available date.');
      return;
    }
    try {
      const res = await api.post('/orders', {
        customerId: currentUser.id,
        customerName: currentUser.name,
        customerEmail: currentUser.email,
        customerPhone: currentUser.phone || '',
        vendorId: selectedVendor.id,
        vendorName: selectedVendor.name,
        eventType: bookingForm.eventType,
        location: bookingForm.location,
        date: bookingForm.eventDate,
        budget: bookingForm.budget,
        details: bookingForm.details
      });
      if (res?.success) {
        setShowBookingModal(false);
        setSuccessMessage('Booking request sent!');
        setShowSuccess(true);
        loadBookings(currentUser);
        createNotification({
          type: 'booking',
          message: `Booking request sent to ${selectedVendor.name}`,
          userId: currentUser.id
        });
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        alert('Failed to send booking request.');
      }
    } catch (err) {
      alert('Failed to send booking request.');
    }
  };

  const submitReview = async (vendorId, rating, comment) => {
    try {
      await api.post('/orders/review', {
        orderId: selectedBooking.id,
        customerId: currentUser.id,
        rating: Number(rating),
        comment: comment || ''
      });
      // Reload bookings to reflect review on both dashboards
      await loadBookings(currentUser);
    } catch (err) {
      alert('Failed to submit review');
    }
  };

  const handleLeaveReview = (booking) => {
    setSelectedBooking(booking);
    setShowReviewModal(true);
    setReviewForm({ rating: 5, comment: '' });
  };

  const submitReviewForm = (e) => {
    e.preventDefault();
    submitReview(selectedBooking.vendorId, reviewForm.rating, reviewForm.comment);
    setShowReviewModal(false);
    setSuccessMessage('Review submitted successfully!');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Filter vendors
  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (vendor.serviceType || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (vendor.address || '').toLowerCase().includes(searchQuery.toLowerCase());

    // Build vendor service types array (supports both legacy single and new multi)
    const vendorTypes = Array.isArray(vendor.serviceTypes) && vendor.serviceTypes.length
      ? vendor.serviceTypes
      : (vendor.serviceType ? [vendor.serviceType] : []);

    const selectedTypes = filters.serviceTypes || [];
    const matchesServiceType = selectedTypes.length === 0 || vendorTypes.some(t => selectedTypes.includes(t));
    const matchesLocation = !filters.location || (vendor.address || '').toLowerCase().includes(filters.location.toLowerCase());
    const matchesRating = !filters.minRating || (vendor.rating || 0) >= filters.minRating;

    return matchesSearch && matchesServiceType && matchesLocation && matchesRating;
  });

  // Radius-based distance logic removed; map view remains for browsing

  const myBookings = bookings.filter(b => b.customerId === currentUser?.id);
  const serviceTypes = ['Decorator', 'Caterer', 'Baker', 'Photographer', 'DJ/Music', 'Florist', 'Event Planner'];

  // Availability context for selected vendor (customer view)
  const availabilityBlocksObj = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('festly_availability') || '{}'); } catch { return {}; }
  }, []);

  const { disabledDatesForSelectedVendor, statusMapForSelectedVendor } = React.useMemo(() => {
    if (!selectedVendor) return { disabledDatesForSelectedVendor: new Set(), statusMapForSelectedVendor: {} };
    const blocked = new Set(Object.keys((availabilityBlocksObj[selectedVendor.id] || {})));
    const booked = new Set(bookings.filter(b => b.vendorId === selectedVendor.id && (b.status === 'confirmed' || b.status === 'completed')).map(b => b.eventDate));
    const pending = new Set(bookings.filter(b => b.vendorId === selectedVendor.id && b.status === 'pending').map(b => b.eventDate));
    const disabled = new Set([...booked, ...blocked]);
    const status = {};
    pending.forEach(d => status[d] = 'pending');
    booked.forEach(d => status[d] = 'booked');
    blocked.forEach(d => { if (!status[d]) status[d] = 'blocked'; });
    return { disabledDatesForSelectedVendor: disabled, statusMapForSelectedVendor: status };
  }, [availabilityBlocksObj, bookings, selectedVendor]);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
                <h1 className="text-xl font-bold">Festly</h1>
              </div>
            </Link>
            <span className="text-gray-600">Customer Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/customer-profile" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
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
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 mb-1">Total Bookings</p>
                <h3 className="text-3xl font-bold">{myBookings.length}</h3>
              </div>
              <Package size={40} className="text-purple-200" />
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

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">Confirmed</p>
                <h3 className="text-3xl font-bold">{myBookings.filter(b => b.status === 'confirmed').length}</h3>
              </div>
              <CheckCircle size={40} className="text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 mb-1">Completed</p>
                <h3 className="text-3xl font-bold">{myBookings.filter(b => b.status === 'completed').length}</h3>
              </div>
              <ShoppingBag size={40} className="text-green-200" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vendors by name, service, or location..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Filter size={20} />
              Filters
            </button>
            <div className="flex border-2 border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-3 flex items-center gap-2 transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <List size={20} />
                List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-4 py-3 flex items-center gap-2 transition-colors ${
                  viewMode === 'map' 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MapIcon size={20} />
                Map
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="grid md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Types (select multiple)</label>
                <div className="grid grid-cols-2 gap-2">
                  {serviceTypes.map(type => (
                    <label key={type} className={`flex items-center gap-2 px-3 py-2 border-2 rounded-lg cursor-pointer text-sm ${
                      (filters.serviceTypes || []).includes(type)
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}>
                      <input
                        type="checkbox"
                        checked={(filters.serviceTypes || []).includes(type)}
                        onChange={() => {
                          const current = filters.serviceTypes || [];
                          const next = current.includes(type)
                            ? current.filter(t => t !== type)
                            : [...current, type];
                          setFilters({ ...filters, serviceTypes: next });
                        }}
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                  placeholder="City or area"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Rating</label>
                <select
                  value={filters.minRating}
                  onChange={(e) => setFilters({...filters, minRating: parseFloat(e.target.value)})}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                >
                  <option value="0">Any Rating</option>
                  <option value="3">3+ Stars</option>
                  <option value="4">4+ Stars</option>
                  <option value="4.5">4.5+ Stars</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => setFilters({ serviceTypes: [], location: '', minRating: 0, maxPrice: '', minPrice: '', availableDate: '' })}
                  className="w-full px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Vendors Grid or Map */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Available Vendors ({filteredVendors.length})
          </h3>
          
          {viewMode === 'map' ? (
            <MapView 
              vendors={filteredVendors} 
              onVendorSelect={handleBookVendor}
              center={userLocation ? [userLocation.lat, userLocation.lng] : [28.6139, 77.2090]}
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVendors.length === 0 ? (
                <div className="col-span-full text-center py-12 text-gray-500">
                  No vendors found matching your criteria
                </div>
              ) : (
                filteredVendors.map(vendor => (
                  <VendorCard
                    key={vendor.id}
                    vendor={vendor}
                    onBook={handleBookVendor}
                  />
                ))
              )}
            </div>
          )}
        </div>

        {/* My Bookings */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            My Bookings
          </h3>
          <div className="space-y-4">
            {myBookings.length === 0 && (
              <p className="text-center py-8 text-gray-500">No bookings yet. Book a vendor to get started!</p>
            )}
            {myBookings.length > 0 && myBookings.map(booking => (
              <BookingCard key={booking.id} booking={booking} onReview={handleLeaveReview} />
            ))}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedVendor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Book {selectedVendor.name}</h3>
              <button onClick={() => setShowBookingModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={submitBooking} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Event Date</label>
                <div className="border-2 border-gray-200 rounded-lg p-3">
                  <DateCalendar
                    value={bookingForm.eventDate}
                    onChange={(dateStr) => setBookingForm({ ...bookingForm, eventDate: dateStr })}
                    statusMap={statusMapForSelectedVendor}
                    disableDates={disabledDatesForSelectedVendor}
                    allowPast={false}
                    compact={true}
                  />
                </div>
                {bookingForm.eventDate && disabledDatesForSelectedVendor.has(bookingForm.eventDate) && (
                  <p className="mt-2 text-sm text-red-600">Selected date is unavailable. Please choose another date.</p>
                )}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Event Type</label>
                <select
                  value={bookingForm.eventType}
                  onChange={(e) => setBookingForm({...bookingForm, eventType: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                  required
                >
                  <option value="">Select event type</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Corporate">Corporate Event</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Budget</label>
                <input
                  type="text"
                  value={bookingForm.budget}
                  onChange={(e) => setBookingForm({...bookingForm, budget: e.target.value})}
                  placeholder="₹50,000"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Location</label>
                <input
                  type="text"
                  value={bookingForm.location}
                  onChange={(e) => setBookingForm({...bookingForm, location: e.target.value})}
                  placeholder="Event location"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Additional Details</label>
                <textarea
                  value={bookingForm.details}
                  onChange={(e) => setBookingForm({...bookingForm, details: e.target.value})}
                  placeholder="Tell us more about your event..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                  rows="4"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Send Booking Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Leave a Review</h3>
              <button onClick={() => setShowReviewModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={submitReviewForm} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm({...reviewForm, rating: star})}
                      className="focus:outline-none"
                    >
                      <Star
                        size={32}
                        className={star <= reviewForm.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-gray-600 font-medium">{reviewForm.rating} / 5</span>
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Your Review</label>
                <textarea
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                  placeholder="Share your experience with this vendor..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                  rows="5"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function VendorCard({ vendor, onBook }) {
  const reviews = JSON.parse(localStorage.getItem('festly_reviews') || '[]');
  const vendorReviews = reviews.filter(r => r.vendorId === vendor.id);
  const rating = vendor.rating || 0;
  const reviewCount = vendorReviews.length;
  const vendorTypes = Array.isArray(vendor.serviceTypes) && vendor.serviceTypes.length
    ? vendor.serviceTypes
    : (vendor.serviceType ? [vendor.serviceType] : []);

  return (
    <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors bg-gradient-to-br from-white to-purple-50">
      <h4 className="font-bold text-lg text-gray-800 mb-2">{vendor.name}</h4>
      <div className="space-y-2 text-sm mb-4">
        {vendorTypes.length > 0 && (
          <div className="flex items-center gap-2 text-gray-600 flex-wrap">
            <MapPin size={16} className="text-purple-600" />
            {vendorTypes.map((t) => (
              <span key={t} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium mr-1">
                {t}
              </span>
            ))}
          </div>
        )}
        <p className="flex items-center gap-2 text-gray-600">
          <MapPin size={16} className="text-pink-600" />
          {vendor.address || 'Location not specified'}
        </p>
        <p className="flex items-center gap-2 text-gray-600">
          <Phone size={16} className="text-blue-600" />
          {vendor.phone || 'N/A'}
        </p>
        <div className="flex items-center gap-2">
          <Star size={16} className="text-yellow-500 fill-yellow-500" />
          <span className="font-medium text-gray-800">
            {rating.toFixed(1)} ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
          </span>
        </div>
      </div>
      <button
        onClick={() => onBook(vendor)}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
      >
        Book Now
      </button>
    </div>
  );
}

function BookingCard({ booking, onReview }) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  // Check if booking has been reviewed
  const reviews = JSON.parse(localStorage.getItem('festly_reviews') || '[]');
  const hasReview = reviews.some(r => r.vendorId === booking.vendorId && r.customerId === booking.customerId);

  return (
    <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-bold text-gray-800">{booking.vendorName}</h4>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </div>
      <div className="space-y-1 text-sm text-gray-600 mb-3">
        <p className="flex items-center gap-2">
          <Calendar size={14} />
          {booking.eventDate} - {booking.eventType}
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
        {(booking.status === 'confirmed' || booking.status === 'completed') && (booking.vendorEmail || booking.vendorPhone) && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="font-semibold text-gray-700 mb-1">Vendor Contact:</p>
            {booking.vendorEmail && (
              <p className="flex items-center gap-2 text-gray-600">
                <Mail size={14} />
                {booking.vendorEmail}
              </p>
            )}
            {booking.vendorPhone && (
              <p className="flex items-center gap-2 text-gray-600">
                <Phone size={14} />
                {booking.vendorPhone}
              </p>
            )}
          </div>
        )}
      </div>
      {booking.status === 'completed' && !hasReview && onReview && (
        <button
          onClick={() => onReview(booking)}
          className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Star size={16} />
          Leave a Review
        </button>
      )}
      {booking.status === 'completed' && hasReview && (
        <div className="text-center text-sm text-green-600 font-medium py-2">
          ✓ Review submitted
        </div>
      )}
    </div>
  );
}
