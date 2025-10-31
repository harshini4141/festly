import React from 'react';
import { LogOut, Store, CheckCircle, Package, Clock, TrendingUp, Eye, MapPin, Calendar, Phone, Star, Mail } from 'lucide-react';

export default function VendorDashboard({ currentUser, onLogout, vendors, orders, setOrders }) {
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState('');

  const [vendorForm, setVendorForm] = React.useState({
    name: currentUser?.name || '',
    serviceType: '',
    location: '',
    contact: '',
    email: currentUser?.email || ''
  });

  const serviceTypes = [
    'Decorator',
    'Caterer',
    'Baker',
    'Photographer',
    'DJ/Music',
    'Florist',
    'Event Planner'
  ];

  const handleVendorUpdate = (e) => {
    e.preventDefault();
    setSuccessMessage('Profile updated successfully!');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    setSuccessMessage(`Order ${newStatus}!`);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Filter orders that match vendor's service type (if set)
  const vendorOrders = vendorForm.serviceType 
    ? orders.filter(order => order.eventType === vendorForm.serviceType)
    : orders;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
              <h1 className="text-xl font-bold">Festly</h1>
            </div>
            <span className="text-gray-600">Vendor Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-medium text-gray-800">{currentUser.name}</p>
              <p className="text-sm text-gray-500">{currentUser.email}</p>
            </div>
            <button
              onClick={onLogout}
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
                <p className="text-purple-100 mb-1">Total Orders</p>
                <h3 className="text-3xl font-bold">{vendorOrders.length}</h3>
              </div>
              <Package size={40} className="text-purple-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 mb-1">Pending</p>
                <h3 className="text-3xl font-bold">{vendorOrders.filter(o => o.status === 'pending').length}</h3>
              </div>
              <Clock size={40} className="text-yellow-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">Accepted</p>
                <h3 className="text-3xl font-bold">{vendorOrders.filter(o => o.status === 'accepted').length}</h3>
              </div>
              <CheckCircle size={40} className="text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 mb-1">Completed</p>
                <h3 className="text-3xl font-bold">{vendorOrders.filter(o => o.status === 'completed').length}</h3>
              </div>
              <TrendingUp size={40} className="text-green-200" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Profile Management */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Store size={28} />
              My Business Profile
            </h2>
            <form onSubmit={handleVendorUpdate} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Business Name</label>
                <input
                  type="text"
                  value={vendorForm.name}
                  onChange={(e) => setVendorForm({...vendorForm, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Your business name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Service Type</label>
                <select
                  value={vendorForm.serviceType}
                  onChange={(e) => setVendorForm({...vendorForm, serviceType: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                >
                  <option value="">Select service type</option>
                  {serviceTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Location</label>
                <input
                  type="text"
                  value={vendorForm.location}
                  onChange={(e) => setVendorForm({...vendorForm, location: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Your city"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Contact Number</label>
                <input
                  type="tel"
                  value={vendorForm.contact}
                  onChange={(e) => setVendorForm({...vendorForm, contact: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={vendorForm.email}
                  onChange={(e) => setVendorForm({...vendorForm, email: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="business@example.com"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle size={20} />
                Update Profile
              </button>
            </form>
          </div>

          {/* Incoming Orders */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Eye size={28} />
              Incoming Orders
            </h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {vendorOrders.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No incoming orders yet.</p>
              ) : (
                vendorOrders.map(order => (
                  <div key={order.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors bg-gradient-to-br from-white to-blue-50">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-gray-800">{order.customerName}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'rejected' ? 'bg-red-100 text-red-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600 mb-3">
                      <p className="flex items-center gap-2">
                        <Store size={14} />
                        {order.eventType}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={14} />
                        {order.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar size={14} />
                        {order.date}
                      </p>
                      {order.budget && <p className="font-medium text-purple-600">{order.budget}</p>}
                    </div>
                    {order.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateOrderStatus(order.id, 'accepted')}
                          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'rejected')}
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                    {order.status === 'accepted' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'completed')}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Mark as Completed
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* All Vendors List */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mt-8">
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            All Registered Vendors ({vendors.length})
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vendors.map(vendor => (
              <div key={vendor.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors bg-gradient-to-br from-white to-purple-50">
                <h4 className="font-bold text-lg text-gray-800 mb-2">{vendor.name}</h4>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2 text-gray-600">
                    <Store size={16} className="text-purple-600" />
                    {vendor.serviceType}
                  </p>
                  <p className="flex items-center gap-2 text-gray-600">
                    <MapPin size={16} className="text-pink-600" />
                    {vendor.location}
                  </p>
                  <p className="flex items-center gap-2 text-gray-600">
                    <Phone size={16} className="text-blue-600" />
                    {vendor.contact}
                  </p>
                  <p className="flex items-center gap-2 text-gray-600">
                    <Star size={16} className="text-yellow-500" />
                    {vendor.rating} ⭐ ({vendor.ordersCompleted} orders)
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
