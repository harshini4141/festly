import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Store, AlertCircle, CheckCircle } from 'lucide-react';
import { api } from '../shared/api';

export default function SignUpPage() {
  const navigate = useNavigate();
  const [signupForm, setSignupForm] = React.useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
    phone: '',
    address: '',
    serviceType: '',
    location: ''
  });
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (signupForm.password !== signupForm.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (signupForm.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Vendor-specific validation
    if (signupForm.role === 'vendor' && (!signupForm.serviceType || !signupForm.location)) {
      setError('Vendors must provide service type and location');
      return;
    }

    try {
      const res = await api.post('/auth/signup', {
        name: signupForm.name,
        email: signupForm.email,
        password: signupForm.password,
        role: signupForm.role,
        phone: signupForm.phone,
        address: signupForm.address,
        serviceType: signupForm.serviceType || undefined,
        location: signupForm.location || undefined,
      });

      if (res?.success && res?.token) {
        localStorage.setItem('festly_token', res.token);
        localStorage.setItem('festly_user', JSON.stringify(res.data));
        setSuccess(true);

        const role = res.data?.role || signupForm.role;
        setTimeout(() => {
          if (role === 'vendor') {
            navigate('/vendor-dashboard');
          } else if (role === 'admin') {
            navigate('/admin-dashboard');
          } else {
            navigate('/customer-dashboard');
          }
        }, 800);
      } else {
        setError('Sign up failed. Please try again.');
      }
    } catch (err) {
      setError(err?.message || 'Sign up failed. Please try again.');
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
          <p className="text-gray-600 text-lg">Create Your Account</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="text-red-600" size={20} />
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border-2 border-green-200 rounded-lg p-4 flex items-center gap-3">
            <CheckCircle className="text-green-600" size={20} />
            <p className="text-green-600 text-sm">Account created successfully! Redirecting...</p>
          </div>
        )}

        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">I want to register as:</label>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                type="button"
                onClick={() => setSignupForm({...signupForm, role: 'customer'})}
                className={`py-3 rounded-lg font-medium transition-all flex flex-col items-center gap-2 ${
                  signupForm.role === 'customer'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'border-2 border-gray-200 text-gray-600 hover:border-purple-400'
                }`}
              >
                <Users size={22} />
                Customer
              </button>
              <button
                type="button"
                onClick={() => setSignupForm({...signupForm, role: 'vendor'})}
                className={`py-3 rounded-lg font-medium transition-all flex flex-col items-center gap-2 ${
                  signupForm.role === 'vendor'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'border-2 border-gray-200 text-gray-600 hover:border-purple-400'
                }`}
              >
                <Store size={22} />
                Vendor
              </button>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              {signupForm.role === 'vendor' ? 'Business Name' : 'Full Name'}
            </label>
            <input
              type="text"
              value={signupForm.name}
              onChange={(e) => setSignupForm({...signupForm, name: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder={signupForm.role === 'vendor' ? 'Your business name' : 'Your full name'}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <input
              type="email"
              value={signupForm.email}
              onChange={(e) => setSignupForm({...signupForm, email: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
            <input
              type="tel"
              value={signupForm.phone}
              onChange={(e) => setSignupForm({...signupForm, phone: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          {signupForm.role === 'vendor' && (
            <>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Service Type <span className="text-red-500">*</span></label>
                <select
                  value={signupForm.serviceType}
                  onChange={(e) => setSignupForm({...signupForm, serviceType: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  required={signupForm.role === 'vendor'}
                >
                  <option value="">Select service type</option>
                  <option value="Caterer">Caterer</option>
                  <option value="Decorator">Decorator</option>
                  <option value="Photographer">Photographer</option>
                  <option value="Baker">Baker</option>
                  <option value="DJ/Music">DJ/Music</option>
                  <option value="Venue">Venue</option>
                  <option value="Florist">Florist</option>
                  <option value="Makeup Artist">Makeup Artist</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Service Location <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={signupForm.location}
                  onChange={(e) => setSignupForm({...signupForm, location: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="e.g., Mumbai, Delhi, Bangalore"
                  required={signupForm.role === 'vendor'}
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              {signupForm.role === 'vendor' ? 'Business Address' : 'Address'}
            </label>
            <input
              type="text"
              value={signupForm.address}
              onChange={(e) => setSignupForm({...signupForm, address: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="City, State"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              value={signupForm.password}
              onChange={(e) => setSignupForm({...signupForm, password: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="At least 6 characters"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Confirm Password</label>
            <input
              type="password"
              value={signupForm.confirmPassword}
              onChange={(e) => setSignupForm({...signupForm, confirmPassword: e.target.value})}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Re-enter password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-medium hover:shadow-lg transition-all"
            disabled={success}
          >
            {success ? 'Creating Account...' : 'Sign Up'}
          </button>

          <div className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-purple-600 font-medium hover:underline">
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
