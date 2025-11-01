import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Store, Edit2, Save, X, CheckCircle, MapPin, Phone, Mail, Briefcase, Upload, Image as ImageIcon, Trash2 } from 'lucide-react';
import VendorAvailability from '../components/VendorAvailability.jsx';

export default function VendorProfile() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = React.useState(null);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editForm, setEditForm] = React.useState({});
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [portfolio, setPortfolio] = React.useState([]);
  const [showImageModal, setShowImageModal] = React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(null);
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem('festly_user') || localStorage.getItem('festly_current_user') || 'null'
    );
    if (!user || user.role !== 'vendor') {
      navigate('/login');
      return;
    }
    setCurrentUser(user);
    setEditForm({
      ...user,
      serviceTypes: user.serviceTypes || (user.serviceType ? [user.serviceType] : [])
    });
    setPortfolio(user.portfolio || []);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('festly_token');
    localStorage.removeItem('festly_user');
    localStorage.removeItem('festly_current_user');
    navigate('/');
  };

  const handleSave = () => {
    // Update in localStorage (backward compatible, no backend write yet)
    const updatedUser = {
      ...editForm,
      portfolio,
      // Keep both formats for backward compatibility
      serviceType: editForm.serviceTypes?.[0] || editForm.serviceType,
      serviceTypes: editForm.serviceTypes || []
    };
    const usersJson = localStorage.getItem('festly_users');
    if (usersJson) {
      const allUsers = JSON.parse(usersJson);
      const updated = allUsers.map(u => u.id === currentUser.id ? updatedUser : u);
      localStorage.setItem('festly_users', JSON.stringify(updated));
    }
    localStorage.setItem('festly_user', JSON.stringify(updatedUser));
    localStorage.removeItem('festly_current_user');

    setCurrentUser(updatedUser);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const toggleServiceType = (type) => {
    const currentTypes = editForm.serviceTypes || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter(t => t !== type)
      : [...currentTypes, type];
    setEditForm({ ...editForm, serviceTypes: newTypes });
  };

  const handleImageUpload = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadProgress('Processing images...');

    // Process multiple files
    Array.from(files).forEach((file, index) => {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name}: File size must be less than 5MB`);
        return;
      }

      // Validate file type
      if (!file.type.match('image/jpeg') && !file.type.match('image/png') && !file.type.match('image/webp') && !file.type.match('image/gif')) {
        alert(`${file.name}: Only JPG, PNG, WebP, and GIF images are allowed`);
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImage = {
          id: Date.now() + index,
          base64: reader.result,
          caption: '',
          fileName: file.name,
          fileSize: file.size,
          uploadedAt: new Date().toISOString()
        };
        setPortfolio(prev => [...prev, newImage]);
        
        // Clear progress after last file
        if (index === files.length - 1) {
          setTimeout(() => setUploadProgress(null), 1000);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      // Create a mock event object for handleImageUpload
      handleImageUpload({ target: { files } });
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const deleteImage = (imageId) => {
    if (confirm('Are you sure you want to delete this image?')) {
      setPortfolio(portfolio.filter(img => img.id !== imageId));
    }
  };

  const updateCaption = (imageId, caption) => {
    setPortfolio(portfolio.map(img => 
      img.id === imageId ? { ...img, caption } : img
    ));
  };

  if (!currentUser) return null;

  const serviceTypes = ['Decorator', 'Caterer', 'Baker', 'Photographer', 'DJ/Music', 'Florist', 'Event Planner'];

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
              <Store size={20} />
              Vendor Profile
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
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-2">
              <Store size={32} />
              Business Profile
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
            {/* Business Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
                <Briefcase size={18} />
                Business Name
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

            {/* Service Type */}
            <div>
              <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
                <Store size={18} />
                Service Type{isEditing && 's'} {isEditing && <span className="text-sm text-gray-500">(Select multiple)</span>}
              </label>
              {isEditing ? (
                <div className="grid md:grid-cols-2 gap-3">
                  {serviceTypes.map(type => (
                    <label 
                      key={type}
                      className={`flex items-center gap-3 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all ${
                        (editForm.serviceTypes || []).includes(type)
                          ? 'border-purple-500 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-purple-300 bg-white'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={(editForm.serviceTypes || []).includes(type)}
                        onChange={() => toggleServiceType(type)}
                        className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span className="font-medium">{type}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {(currentUser.serviceTypes && currentUser.serviceTypes.length > 0) ? (
                    currentUser.serviceTypes.map(type => (
                      <span 
                        key={type}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium"
                      >
                        {type}
                      </span>
                    ))
                  ) : (
                    <p className="text-lg text-gray-800 bg-gray-50 p-3 rounded-lg w-full">
                      {currentUser.serviceType || 'Not specified'}
                    </p>
                  )}
                </div>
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
                Business Address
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

            {/* Stats */}
            <div className="grid md:grid-cols-2 gap-4 pt-6 border-t">
              <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg p-4">
                <p className="text-sm text-purple-600 font-medium mb-1">Rating</p>
                <p className="text-2xl font-bold text-purple-700">{currentUser.rating || 0} ⭐</p>
              </div>
              <div className="bg-gradient-to-br from-pink-100 to-pink-50 rounded-lg p-4">
                <p className="text-sm text-pink-600 font-medium mb-1">Orders Completed</p>
                <p className="text-2xl font-bold text-pink-700">{currentUser.ordersCompleted || 0}</p>
              </div>
            </div>

            {/* Geolocation Fields */}
            {isEditing && (
              <div className="grid md:grid-cols-2 gap-4 pt-6 border-t">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Latitude (for map location)
                  </label>
                  <input
                    type="number"
                    step="0.000001"
                    value={editForm.latitude || ''}
                    onChange={(e) => setEditForm({...editForm, latitude: parseFloat(e.target.value)})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="28.6139"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Longitude (for map location)
                  </label>
                  <input
                    type="number"
                    step="0.000001"
                    value={editForm.longitude || ''}
                    onChange={(e) => setEditForm({...editForm, longitude: parseFloat(e.target.value)})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="77.2090"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Portfolio Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mt-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-blue-600">
              Portfolio Gallery
            </h3>
            {isEditing && (
              <div className="flex gap-2">
                <button
                  onClick={triggerFileInput}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <Upload size={18} />
                  Insert Multiple Photos
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            )}
          </div>

          {uploadProgress && (
            <div className="mb-4 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-lg text-center">
              {uploadProgress}
            </div>
          )}

          {portfolio.length === 0 ? (
            <div
              className={`text-center py-16 rounded-xl border-2 border-dashed transition-all ${
                isDragging 
                  ? 'border-purple-500 bg-purple-50' 
                  : 'border-gray-300 bg-gray-50'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <ImageIcon size={64} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 text-lg mb-2">No portfolio images yet</p>
              {isEditing && (
                <>
                  <p className="text-sm text-gray-400 mb-4">
                    Drag and drop multiple images here or click button to upload
                  </p>
                  <button
                    onClick={triggerFileInput}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all inline-flex items-center gap-2"
                  >
                    <Upload size={20} />
                    Choose Multiple Images
                  </button>
                  <p className="text-xs text-gray-400 mt-3">
                    Select multiple images at once • JPG, PNG, WebP, GIF (Max 5MB per file)
                  </p>
                </>
              )}
            </div>
          ) : (
            <div
              className={`${
                isEditing && isDragging 
                  ? 'border-4 border-dashed border-purple-500 bg-purple-50 rounded-xl p-4' 
                  : ''
              }`}
              onDragOver={isEditing ? handleDragOver : undefined}
              onDragLeave={isEditing ? handleDragLeave : undefined}
              onDrop={isEditing ? handleDrop : undefined}
            >
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {portfolio.map(image => (
                  <div key={image.id} className="relative group border-2 border-gray-200 rounded-lg overflow-hidden hover:border-purple-400 transition-all hover:shadow-lg">
                    <img
                      src={image.base64}
                      alt={image.caption || image.fileName || 'Portfolio'}
                      className="w-full h-48 object-cover cursor-pointer transition-transform group-hover:scale-105"
                      onClick={() => {
                        setSelectedImage(image);
                        setShowImageModal(true);
                      }}
                    />
                    {isEditing && (
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteImage(image.id);
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100"
                          title="Delete Image"
                        >
                          <Trash2 size={16} />
                        </button>
                        <input
                          type="text"
                          value={image.caption || ''}
                          onChange={(e) => {
                            e.stopPropagation();
                            updateCaption(image.id, e.target.value);
                          }}
                          onClick={(e) => e.stopPropagation()}
                          placeholder="Add caption..."
                          className="absolute bottom-0 left-0 right-0 bg-black/80 text-white px-3 py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 outline-none"
                        />
                      </div>
                    )}
                    {!isEditing && image.caption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white px-3 py-2 text-sm">
                        {image.caption}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {isEditing && (
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-500 mb-3">
                    {portfolio.length} image{portfolio.length !== 1 ? 's' : ''} uploaded • Drag & drop more images or click button to add
                  </p>
                  <button
                    onClick={triggerFileInput}
                    className="bg-white border-2 border-purple-400 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition-all inline-flex items-center gap-2"
                  >
                    <Upload size={18} />
                    Add More Images
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Availability Section */}
        <div className="mt-6">
          {currentUser && (
            <VendorAvailability vendorId={currentUser.id} />
          )}
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 backdrop-blur-sm" 
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-6xl w-full">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all"
              title="Close"
            >
              <X size={32} />
            </button>
            <div className="relative bg-white rounded-xl overflow-hidden shadow-2xl">
              <img
                src={selectedImage.base64}
                alt={selectedImage.caption || selectedImage.fileName || 'Portfolio'}
                className="w-full max-h-[80vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              {selectedImage.caption && (
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 text-center">
                  <p className="text-lg">{selectedImage.caption}</p>
                </div>
              )}
              <div className="bg-gray-50 px-4 py-3 text-sm text-gray-600 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <ImageIcon size={16} />
                  {selectedImage.fileName || 'Portfolio Image'}
                </span>
                <span>
                  {new Date(selectedImage.uploadedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
