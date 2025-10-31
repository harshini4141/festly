import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Store, Shield, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = React.useState({
    email: '',
    password: '',
    role: 'customer'
  });
  const [error, setError] = React.useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('festly_users') || '[]');
    
    // Find user with matching credentials
    const user = users.find(u => 
      u.email === loginForm.email && 
      u.password === loginForm.password &&
      u.role === loginForm.role
    );

    if (user) {
      // Store current user session
      localStorage.setItem('festly_current_user', JSON.stringify(user));
      
      // Redirect based on role
      if (user.role === 'admin') {
        navigate('/admin-dashboard');
      } else if (user.role === 'vendor') {
        navigate('/vendor-dashboard');
      } else {
        navigate('/customer-dashboard');
      }
    } else {
      setError('Invalid credentials or role mismatch. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full mb-4">
              <h1 className="text-4xl font-bold">Festly</h1>
            </div>
          </Link>
          <p className="text-gray-600 text-lg">Welcome Back!</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="text-red-600" size={20} />
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <input
              type="email"
              value={loginForm.email}
              onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Enter your password"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-3">Login as:</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setLoginForm({...loginForm, role: 'customer'})}
                className={`py-3 rounded-lg font-medium transition-all flex flex-col items-center gap-2 text-sm ${
                  loginForm.role === 'customer'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'border-2 border-gray-200 text-gray-600 hover:border-purple-400'
                }`}
              >
                <Users size={20} />
                Customer
              </button>
              <button
                type="button"
                onClick={() => setLoginForm({...loginForm, role: 'vendor'})}
                className={`py-3 rounded-lg font-medium transition-all flex flex-col items-center gap-2 text-sm ${
                  loginForm.role === 'vendor'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'border-2 border-gray-200 text-gray-600 hover:border-purple-400'
                }`}
              >
                <Store size={20} />
                Vendor
              </button>
              <button
                type="button"
                onClick={() => setLoginForm({...loginForm, role: 'admin'})}
                className={`py-3 rounded-lg font-medium transition-all flex flex-col items-center gap-2 text-sm ${
                  loginForm.role === 'admin'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'border-2 border-gray-200 text-gray-600 hover:border-purple-400'
                }`}
              >
                <Shield size={20} />
                Admin
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-medium hover:shadow-lg transition-all"
          >
            Login
          </button>

          <div className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-purple-600 font-medium hover:underline">
              Sign Up
            </Link>
          </div>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Demo credentials: admin@festly.com / admin123 (Admin)
          </p>
        </div>
      </div>
    </div>
  );
}
