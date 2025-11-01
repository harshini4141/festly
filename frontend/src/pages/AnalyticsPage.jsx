import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, TrendingUp, DollarSign, Users, Calendar } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function AnalyticsPage() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = React.useState(null);
  // Removed unused dateRange state

  React.useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem('festly_user') || localStorage.getItem('festly_current_user') || 'null'
    );
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    setCurrentUser(user);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('festly_token');
    localStorage.removeItem('festly_user');
    localStorage.removeItem('festly_current_user');
    navigate('/');
  };

  // Load data
  const bookings = JSON.parse(localStorage.getItem('festly_bookings') || '[]');
  const users = JSON.parse(localStorage.getItem('festly_users') || '[]');
  const reviews = JSON.parse(localStorage.getItem('festly_reviews') || '[]');

  // Calculate KPIs
  const totalRevenue = bookings
    .filter(b => b.status === 'completed' && b.budget)
    .reduce((sum, b) => sum + parseFloat(b.budget.replace(/[^0-9.-]+/g, '') || 0), 0);
  
  const avgBookingValue = bookings.length > 0 ? totalRevenue / bookings.filter(b => b.status === 'completed').length : 0;
  const totalCustomers = users.filter(u => u.role === 'customer').length;
  const totalVendors = users.filter(u => u.role === 'vendor').length;

  // Bookings per month
  const bookingsByMonth = {};
  bookings.forEach(b => {
    const date = new Date(b.createdAt);
    const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
    bookingsByMonth[monthYear] = (bookingsByMonth[monthYear] || 0) + 1;
  });
  const bookingsChartData = Object.entries(bookingsByMonth).map(([month, count]) => ({
    month,
    bookings: count
  }));

  // Service type distribution
  const serviceTypeCount = {};
  bookings.forEach(b => {
    const vendor = users.find(u => u.id === b.vendorId);
    if (vendor && vendor.serviceType) {
      serviceTypeCount[vendor.serviceType] = (serviceTypeCount[vendor.serviceType] || 0) + 1;
    }
  });
  const serviceTypeData = Object.entries(serviceTypeCount).map(([name, value]) => ({
    name,
    value
  }));

  // Booking status distribution
  const statusCount = {
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length
  };
  const statusData = Object.entries(statusCount).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value
  }));

  // Rating distribution
  const ratingDistribution = [
    { rating: '5 Stars', count: reviews.filter(r => r.rating === 5).length },
    { rating: '4 Stars', count: reviews.filter(r => r.rating === 4).length },
    { rating: '3 Stars', count: reviews.filter(r => r.rating === 3).length },
    { rating: '2 Stars', count: reviews.filter(r => r.rating === 2).length },
    { rating: '1 Star', count: reviews.filter(r => r.rating === 1).length }
  ];

  const COLORS = ['#8B5CF6', '#EC4899', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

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
            <span className="text-gray-600">Analytics Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/admin-dashboard" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
              Admin Dashboard
            </Link>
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
        {/* KPI Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 mb-1">Total Revenue</p>
                <h3 className="text-3xl font-bold">₹{totalRevenue.toLocaleString()}</h3>
              </div>
              <DollarSign size={40} className="text-green-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">Avg Booking Value</p>
                <h3 className="text-3xl font-bold">₹{Math.round(avgBookingValue).toLocaleString()}</h3>
              </div>
              <TrendingUp size={40} className="text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 mb-1">Total Customers</p>
                <h3 className="text-3xl font-bold">{totalCustomers}</h3>
              </div>
              <Users size={40} className="text-purple-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-pink-100 mb-1">Total Bookings</p>
                <h3 className="text-3xl font-bold">{bookings.length}</h3>
              </div>
              <Calendar size={40} className="text-pink-200" />
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Bookings Over Time */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Bookings Over Time
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={bookingsChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="bookings" stroke="#8B5CF6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Service Type Distribution */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Popular Services
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={serviceTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#EC4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Booking Status */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Booking Status Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Rating Distribution */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Rating Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ratingDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="rating" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#F59E0B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Quick Stats
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border-2 border-purple-200 rounded-lg p-4 bg-gradient-to-br from-white to-purple-50">
              <p className="text-gray-600 text-sm mb-1">Total Vendors</p>
              <p className="text-3xl font-bold text-purple-600">{totalVendors}</p>
            </div>
            <div className="border-2 border-pink-200 rounded-lg p-4 bg-gradient-to-br from-white to-pink-50">
              <p className="text-gray-600 text-sm mb-1">Total Reviews</p>
              <p className="text-3xl font-bold text-pink-600">{reviews.length}</p>
            </div>
            <div className="border-2 border-blue-200 rounded-lg p-4 bg-gradient-to-br from-white to-blue-50">
              <p className="text-gray-600 text-sm mb-1">Avg Rating</p>
              <p className="text-3xl font-bold text-blue-600">
                {reviews.length > 0 
                  ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
                  : '0.0'
                } ⭐
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
