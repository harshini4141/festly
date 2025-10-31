import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, User, Edit2, Save, X, CheckCircle, MapPin, Phone, Mail, ShoppingBag, Calendar } from 'lucide-react';

export default function CustomerProfile() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = React.useState(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editForm, setEditForm] = React.useState({});
  const [showSuccess, setShowSuccess] = React.useState(false);

  React.useEffect(() => {
    const user = JSON.parse(localStorage.getItem('festly_current_user'));
    if (!user || user.role !== 'customer') {
      navigate('/login');
      return;
    }
    setCurrentUser(user);
    setEditForm(user);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('festly_current_user');
    navigate('/');
  };

  const handleSave = () => {
    // Update in localStorage
    const allUsers = JSON.parse(localStorage.getItem('festly_users') || '[]');
    const updated = allUsers.map(u => u.id === currentUser.id ? editForm : u);
    localStorage.setItem('festly_users', JSON.stringify(updated));
    localStorage.setItem('festly_current_user', JSON.stringify(editForm));
    
    setCurrentUser(editForm);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  if (!currentUser) return null;

  const purchases = currentUser.purchases || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
                <h1 className="text-xl font-bold">Festly</h1>
              </div>
            </Link>
            <span className="text-gray-600 flex items-center gap-2">
              <User size={20} />
              My Profile
            </span>
          </div>
          <div className="flex items-center gap-4">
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

      <div className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-lg flex items-center justify-center gap-2 animate-pulse">
            <CheckCircle size={24} />
            <span className="font-medium">Profile updated successfully!</span>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <User size={32} />
              Personal Information
            </h2>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Edit2 size={18} />
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Save size={18} />
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditForm(currentUser);
                  }}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <X size={18} />
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
                <User size={18} />
                Full Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.name || ''}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                />
              ) : (
                <p className="text-lg text-gray-800 bg-gray-50 p-3 rounded-lg">{currentUser.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
                <Mail size={18} />
                Email Address
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={editForm.email || ''}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                />
              ) : (
                <p className="text-lg text-gray-800 bg-gray-50 p-3 rounded-lg">{currentUser.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
                <Phone size={18} />
                Phone Number
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={editForm.phone || ''}
                  onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="+91 XXXXX XXXXX"
                />
              ) : (
                <p className="text-lg text-gray-800 bg-gray-50 p-3 rounded-lg">{currentUser.phone || 'Not provided'}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
                <MapPin size={18} />
                Address
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.address || ''}
                  onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="City, State"
                />
              ) : (
                <p className="text-lg text-gray-800 bg-gray-50 p-3 rounded-lg">{currentUser.address || 'Not provided'}</p>
              )}
            </div>
          </div>
        </div>

        {/* Purchase History */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
            <ShoppingBag size={28} />
            Purchase History
          </h3>
          
          {purchases.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">No purchases yet</p>
              <p className="text-gray-400 text-sm mt-2">Your event bookings will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {purchases.map((purchase, idx) => (
                <div key={idx} className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-800">{purchase.service}</h4>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Completed
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <Calendar size={14} />
                      {purchase.date}
                    </p>
                    <p className="font-medium text-purple-600">{purchase.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
