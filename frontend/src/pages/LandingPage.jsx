import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Store, Shield, Calendar, TrendingUp, Star, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full">
              <h1 className="text-xl font-bold">Festly</h1>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">Features</a>
            <a href="#about" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">About</a>
            <a href="#contact" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="px-6 py-2 rounded-lg border-2 border-purple-600 text-purple-600 font-medium hover:bg-purple-50 transition-all">
              Login
            </Link>
            <Link to="/signup" className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg transition-all">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Connect with <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Trusted Event Vendors</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Find the perfect vendors for your events. Caterers, decorators, bakers, photographers, and more—all in one place.
            </p>
            <div className="flex gap-4">
              <Link to="/signup" className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-xl transition-all flex items-center gap-2">
                Get Started
                <ArrowRight size={20} />
              </Link>
              <a href="#features" className="px-8 py-4 rounded-lg border-2 border-gray-300 text-gray-700 font-medium hover:border-purple-600 hover:text-purple-600 transition-all">
                Learn More
              </a>
            </div>
            <div className="flex gap-8 mt-12">
              <div>
                <p className="text-3xl font-bold text-purple-600">500+</p>
                <p className="text-gray-600">Vendors</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-pink-600">10k+</p>
                <p className="text-gray-600">Events</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-600">4.9★</p>
                <p className="text-gray-600">Rating</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-transform">
              <Users size={40} className="mb-3" />
              <h3 className="text-lg font-semibold mb-2">For Customers</h3>
              <p className="text-sm text-purple-100">Find and book vendors effortlessly</p>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-transform mt-8">
              <Store size={40} className="mb-3" />
              <h3 className="text-lg font-semibold mb-2">For Vendors</h3>
              <p className="text-sm text-pink-100">Grow your business and reach more clients</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-transform">
              <Shield size={40} className="mb-3" />
              <h3 className="text-lg font-semibold mb-2">Admin Control</h3>
              <p className="text-sm text-blue-100">Manage platform and ensure quality</p>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-transform mt-8">
              <Calendar size={40} className="mb-3" />
              <h3 className="text-lg font-semibold mb-2">Easy Booking</h3>
              <p className="text-sm text-amber-100">Schedule events with one click</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Festly?</h2>
          <p className="text-xl text-gray-600">Everything you need to plan the perfect event</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<TrendingUp size={32} />}
            title="Smart Matching"
            description="Our AI-powered system matches you with the best vendors based on your location, budget, and event type."
            gradient="from-purple-500 to-indigo-500"
          />
          <FeatureCard 
            icon={<Star size={32} />}
            title="Verified Vendors"
            description="All vendors are verified and rated by real customers. Book with confidence."
            gradient="from-pink-500 to-rose-500"
          />
          <FeatureCard 
            icon={<Shield size={32} />}
            title="Secure Platform"
            description="Your data is protected with enterprise-grade security. Safe and reliable bookings."
            gradient="from-blue-500 to-cyan-500"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About Festly</h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Festly is your one-stop platform for connecting with trusted event vendors. Whether you're planning a wedding, birthday party, corporate event, or any celebration, we make it easy to find and book the best vendors in your area.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our platform empowers vendors to grow their business while providing customers with a seamless booking experience. Join thousands of happy customers and vendors who trust Festly for their event needs.
              </p>
              <div className="flex gap-4">
                <div className="bg-purple-100 rounded-lg p-4 flex-1">
                  <p className="text-2xl font-bold text-purple-600 mb-1">500+</p>
                  <p className="text-sm text-gray-600">Registered Vendors</p>
                </div>
                <div className="bg-pink-100 rounded-lg p-4 flex-1">
                  <p className="text-2xl font-bold text-pink-600 mb-1">10k+</p>
                  <p className="text-sm text-gray-600">Successful Events</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white rounded-lg p-3 shadow">
                    <Users className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Easy Registration</h3>
                    <p className="text-gray-600 text-sm">Sign up as a customer or vendor in minutes</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white rounded-lg p-3 shadow">
                    <Store className="text-pink-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Browse & Book</h3>
                    <p className="text-gray-600 text-sm">Find vendors, compare, and book instantly</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white rounded-lg p-3 shadow">
                    <Star className="text-amber-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Rate & Review</h3>
                    <p className="text-gray-600 text-sm">Share your experience and help others</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600">Have questions? We'd love to hear from you</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Mail className="text-purple-600" size={28} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-600">support@festly.com</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="bg-pink-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Phone className="text-pink-600" size={28} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <MapPin className="text-blue-600" size={28} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
            <p className="text-gray-600">Mumbai, India</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full inline-block mb-4">
                <h3 className="font-bold">Festly</h3>
              </div>
              <p className="text-gray-400 text-sm">Your trusted event vendor marketplace</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                <li><Link to="/signup" className="hover:text-white transition-colors">Sign Up</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Vendors</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Register</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Festly. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient }) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all">
      <div className={`bg-gradient-to-r ${gradient} text-white rounded-lg p-4 w-16 h-16 flex items-center justify-center mb-6`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
