import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Users, Store, Shield, AlertCircle, X, Mail, CheckCircle } from 'lucide-react';
import { api } from '../shared/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loginForm, setLoginForm] = React.useState({
    email: '',
    password: '',
    role: 'customer'
  });
  const [error, setError] = React.useState('');
  const [successMessage, setSuccessMessage] = React.useState('');
  const [showForgotModal, setShowForgotModal] = React.useState(false);
  const [forgotEmail, setForgotEmail] = React.useState('');
  const [forgotSuccess, setForgotSuccess] = React.useState(false);
  const [forgotError, setForgotError] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Check for success message from password reset redirect
  React.useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      // Clear the message after 5 seconds
      setTimeout(() => {
        setSuccessMessage('');
      }, 5000);
    }
  }, [location]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    try {
      const res = await api.post('/auth/login', {
        email: loginForm.email,
        password: loginForm.password,
        role: loginForm.role,
      });

      // Expecting { success, data, token }
      if (res?.success && res?.token) {
        localStorage.setItem('festly_token', res.token);
        localStorage.setItem('festly_user', JSON.stringify(res.data));

        const role = res.data?.role || loginForm.role;
        if (role === 'admin') {
          navigate('/admin-dashboard');
        } else if (role === 'vendor') {
          navigate('/vendor-dashboard');
        } else {
          navigate('/customer-dashboard');
        }
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (err) {
      setError(err?.message || 'Login failed. Please try again.');
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotSuccess(false);
    setIsSubmitting(true);

    try {
      console.log('Sending forgot password request for:', forgotEmail);
      console.log('API base URL:', '/auth/forgot-password');
      const res = await api.post('/auth/forgot-password', { email: forgotEmail });
      console.log('Forgot password response:', res);
      if (res?.success) {
        setForgotSuccess(true);
        setForgotEmail('');
        // Auto close modal after 3 seconds
        setTimeout(() => {
          setShowForgotModal(false);
          setForgotSuccess(false);
        }, 3000);
      } else {
        setForgotError('Failed to send reset email. Please try again.');
      }
    } catch (err) {
      console.error('Forgot password error:', err);
      setForgotError(err?.message || 'Failed to connect to server. Please ensure backend is running.');
    } finally {
      setIsSubmitting(false);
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

        {successMessage && (
          <div className="mb-6 bg-green-50 border-2 border-green-200 rounded-lg p-4 flex items-center gap-3">
            <CheckCircle className="text-green-600" size={20} />
            <p className="text-green-600 text-sm">{successMessage}</p>
          </div>
        )}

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

          <div className="text-center text-sm">
            <button
              type="button"
              onClick={() => setShowForgotModal(true)}
              className="text-purple-600 font-medium hover:underline"
            >
              Forgot Password?
            </button>
          </div>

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

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Reset Password</h3>
              <button
                onClick={() => {
                  setShowForgotModal(false);
                  setForgotEmail('');
                  setForgotError('');
                  setForgotSuccess(false);
                }}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {forgotSuccess ? (
              <div className="text-center py-8">
                <div className="mb-4 flex justify-center">
                  <div className="bg-green-100 rounded-full p-4">
                    <CheckCircle className="text-green-600" size={48} />
                  </div>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Email Sent!</h4>
                <p className="text-gray-600">
                  Check your email for password reset instructions.
                </p>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-6">
                <div>
                  <p className="text-gray-600 mb-4">
                    Enter your email address and we'll send you instructions to reset your password.
                  </p>
                  
                  {forgotError && (
                    <div className="mb-4 bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-center gap-3">
                      <AlertCircle className="text-red-600" size={20} />
                      <p className="text-red-600 text-sm">{forgotError}</p>
                    </div>
                  )}

                  <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotModal(false);
                      setForgotEmail('');
                      setForgotError('');
                    }}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
