import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Users, Store, Shield, Trash2, Edit2, X, CheckCircle } from 'lucide-react';
import { api } from '../shared/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = React.useState([]);
  const [editingUser, setEditingUser] = React.useState(null);
  const [showEditModal, setShowEditModal] = React.useState(false);
  const [currentUser, setCurrentUser] = React.useState(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  // Removed unused selection state and actions

  React.useEffect(() => {
    const current = JSON.parse(
      localStorage.getItem('festly_user') || localStorage.getItem('festly_current_user') || 'null'
    );
    if (!current || current.role !== 'admin') {
      navigate('/login');
      return;
    }
    setCurrentUser(current);
    loadUsers();
  }, [navigate]);

  const loadUsers = async () => {
    try {
      // Fetch customers and vendors from backend
      const [usersRes, vendorsRes] = await Promise.all([
        api.get('/users'),
        api.get('/vendors'),
      ]);

      // usersRes.data already contains role (customer/vendor/admin) - filter out admin
      const customers = (usersRes?.data || []).filter(u => u.role !== 'admin');

      // Map vendors to user-like objects with role 'vendor'
      const vendors = (vendorsRes?.data || []).map(v => ({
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

      setUsers([...vendors, ...customers]);
    } catch (err) {
      console.error('Failed to load users from API, falling back to localStorage', err);
      const allUsers = JSON.parse(localStorage.getItem('festly_users') || '[]');
      setUsers(allUsers.filter(u => u.role !== 'admin'));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('festly_token');
    localStorage.removeItem('festly_user');
    localStorage.removeItem('festly_current_user');
    navigate('/');
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const allUsers = JSON.parse(localStorage.getItem('festly_users') || '[]');
      const updated = allUsers.filter(u => u.id !== userId);
      localStorage.setItem('festly_users', JSON.stringify(updated));
      loadUsers();
    }
  };

  const handleEditUser = (user) => {
    setEditingUser({...user});
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    const allUsers = JSON.parse(localStorage.getItem('festly_users') || '[]');
    const updated = allUsers.map(u => u.id === editingUser.id ? editingUser : u);
    localStorage.setItem('festly_users', JSON.stringify(updated));
    setShowEditModal(false);
    setEditingUser(null);
    loadUsers();
  };

  const exportToCSV = (data, filename) => {
    if (data.length === 0) {
      alert('No data to export');
      return;
    }
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header];
          return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        }).join(',')
      )
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportVendors = () => {
    const vendorsList = users.filter(u => u.role === 'vendor');
    const exportData = vendorsList.map(v => ({
      ID: v.id,
      Name: v.name,
      Email: v.email,
      Phone: v.phone || 'N/A',
      ServiceType: v.serviceType || 'N/A',
      Address: v.address || 'N/A',
      Rating: v.rating || 0,
      OrdersCompleted: v.ordersCompleted || 0,
      CreatedAt: new Date(v.createdAt).toLocaleDateString()
    }));
    exportToCSV(exportData, 'vendors.csv');
  };

  const handleExportCustomers = () => {
    const customersList = users.filter(u => u.role === 'customer');
    const exportData = customersList.map(c => ({
      ID: c.id,
      Name: c.name,
      Email: c.email,
      Phone: c.phone || 'N/A',
      Address: c.address || 'N/A',
      CreatedAt: new Date(c.createdAt).toLocaleDateString()
    }));
    exportToCSV(exportData, 'customers.csv');
  };

  // Selection helpers removed as bulk actions UI is not present

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const vendors = filteredUsers.filter(u => u.role === 'vendor');
  const customers = filteredUsers.filter(u => u.role === 'customer');

  if (!currentUser) return null;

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
              <Shield size={20} />
              Admin Dashboard
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-medium text-gray-800">{currentUser.name}</p>
              <p className="text-sm text-gray-500">Administrator</p>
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
        {/* Search */}
        <div className="bg-white rounded-2xl shadow p-4 mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users by name or email..."
            className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
          />
        </div>
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 mb-1">Total Users</p>
                <h3 className="text-3xl font-bold">{users.length}</h3>
              </div>
              <Users size={40} className="text-purple-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-pink-100 mb-1">Vendors</p>
                <h3 className="text-3xl font-bold">{vendors.length}</h3>
              </div>
              <Store size={40} className="text-pink-200" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 mb-1">Customers</p>
                <h3 className="text-3xl font-bold">{customers.length}</h3>
              </div>
              <Users size={40} className="text-blue-200" />
            </div>
          </div>
        </div>

        {/* Vendors Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Store size={28} />
              Registered Vendors ({vendors.length})
            </h2>
            <button
              onClick={handleExportVendors}
              className="px-3 py-2 text-sm rounded-lg border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
            >
              Export Vendors
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Address</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {vendors.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-4 py-8 text-center text-gray-500">No vendors registered yet</td>
                  </tr>
                ) : (
                  vendors.map(vendor => (
                    <tr key={vendor.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-800">{vendor.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{vendor.email}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{vendor.phone || 'N/A'}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{vendor.address || 'N/A'}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditUser(vendor)}
                            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(vendor.id)}
                            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customers Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Users size={28} />
              Registered Customers ({customers.length})
            </h2>
            <button
              onClick={handleExportCustomers}
              className="px-3 py-2 text-sm rounded-lg border-2 border-pink-300 text-pink-700 hover:bg-pink-50"
            >
              Export Customers
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Address</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-4 py-8 text-center text-gray-500">No customers registered yet</td>
                  </tr>
                ) : (
                  customers.map(customer => (
                    <tr key={customer.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-800">{customer.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{customer.email}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{customer.phone || 'N/A'}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{customer.address || 'N/A'}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditUser(customer)}
                            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(customer.id)}
                            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Edit User</h3>
              <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={editingUser.phone || ''}
                  onChange={(e) => setEditingUser({...editingUser, phone: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Address</label>
                <input
                  type="text"
                  value={editingUser.address || ''}
                  onChange={(e) => setEditingUser({...editingUser, address: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                />
              </div>
              <button
                onClick={handleSaveEdit}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle size={20} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
