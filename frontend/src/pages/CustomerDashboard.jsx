import React from 'react';
import { LogOut, Plus, Search, X, CheckCircle, ShoppingBag, Clock, MapPin, Calendar, Store, Star, Phone } from 'lucide-react';

export default function CustomerDashboard({ currentUser, onLogout, vendors, orders, setOrders }) {
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [matchedVendors, setMatchedVendors] = React.useState([]);
  const [showMatches, setShowMatches] = React.useState(false);

  const [customerForm, setCustomerForm] = React.useState({
    name: '',
    eventType: '',
    location: '',
    date: '',
    budget: '',
    details: ''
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

  const handleCustomerOrder = async (e) => {
    e.preventDefault();
    const newOrder = {
      id: Date.now(),
      customerName: currentUser.name,
      ...customerForm,
      status: 'pending'
    };
    setOrders([...orders, newOrder]);
    
    const matches = vendors.filter(vendor => 
      vendor.serviceType.toLowerCase() === customerForm.eventType.toLowerCase() ||
      vendor.location.toLowerCase() === customerForm.location.toLowerCase()
    );
    setMatchedVendors(matches);
    setShowMatches(true);
    setSuccessMessage('Order placed! Here are matching vendors.');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    
    // Reset form
    setCustomerForm({
      name: '',
      eventType: '',
      location: '',
      date: '',
      budget: '',
      details: ''
    });
  };

  const myOrders = orders.filter(order => order.customerName === currentUser.name);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
              <h1 className="text-xl font-bold">Festly</h1>
            </div>
            <span className="text-gray-600">Customer Dashboard</span>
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
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 mb-1">Total Orders</p>
                <h3 className="text-3xl font-bold">{myOrders.length}</h3>
              </div>
              <ShoppingBag size={40} className="text-purple-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-pink-100 mb-1">Pending</p>
                <h3 className="text-3xl font-bold">{myOrders.filter(o => o.status === 'pending').length}</h3>
              </div>
              <Clock size={40} className="text-pink-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">Completed</p>
                <h3 className="text-3xl font-bold">{myOrders.filter(o => o.status === 'completed').length}</h3>
              </div>
              <CheckCircle size={40} className="text-blue-200" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Place Order Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Plus size={28} />
              Place New Order
            </h2>
            <form onSubmit={handleCustomerOrder} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Service Type</label>
                <select
                  value={customerForm.eventType}
                  onChange={(e) => setCustomerForm({...customerForm, eventType: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  required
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
                  value={customerForm.location}
                  onChange={(e) => setCustomerForm({...customerForm, location: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Enter your city"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Event Date</label>
                <input
                  type="date"
                  value={customerForm.date}
                  onChange={(e) => setCustomerForm({...customerForm, date: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Budget</label>
                <input
                  type="text"
                  value={customerForm.budget}
                  onChange={(e) => setCustomerForm({...customerForm, budget: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="₹50,000"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Additional Details</label>
                <textarea
                  value={customerForm.details}
                  onChange={(e) => setCustomerForm({...customerForm, details: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  rows="3"
                  placeholder="Tell us more about your event..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Search size={20} />
                Find Vendors
              </button>
            </form>
          </div>

          {/* My Orders */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              My Orders
            </h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {myOrders.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No orders yet. Place your first order!</p>
              ) : (
                myOrders.map(order => (
                  <div key={order.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{order.eventType}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'accepted' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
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
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Matched Vendors */}
        {showMatches && (
          <div className="bg-white rounded-2xl shadow-xl p-6 mt-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Matching Vendors ({matchedVendors.length})
              </h3>
              <button
                onClick={() => setShowMatches(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            {matchedVendors.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No vendors found. Try different criteria!</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchedVendors.map(vendor => (
                  <div key={vendor.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors bg-gradient-to-br from-white to-purple-50">
                    <h4 className="font-bold text-lg text-gray-800 mb-2">{vendor.name}</h4>
                    <div className="space-y-2 text-sm mb-3">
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
                    <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all">
                      Contact Vendor
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
