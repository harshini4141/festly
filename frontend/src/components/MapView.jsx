import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MapPin, Star, Phone } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function MapView({ vendors, onVendorSelect, center = [28.6139, 77.2090] }) {
  // Filter vendors with valid coordinates
  const vendorsWithLocation = vendors.filter(v => v.latitude && v.longitude);

  return (
    <div className="w-full h-[600px] rounded-2xl overflow-hidden shadow-xl border-2 border-gray-200">
      <MapContainer
        center={center}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {vendorsWithLocation.map(vendor => (
          <Marker
            key={vendor.id}
            position={[vendor.latitude, vendor.longitude]}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h4 className="font-bold text-lg mb-2">{vendor.name}</h4>
                <div className="space-y-1 text-sm">
                  {/* Service types badges */}
                  {(() => {
                    const types = Array.isArray(vendor.serviceTypes) && vendor.serviceTypes.length
                      ? vendor.serviceTypes
                      : (vendor.serviceType ? [vendor.serviceType] : []);
                    return types.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {types.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : null;
                  })()}
                  <p className="flex items-center gap-2">
                    <MapPin size={14} className="text-purple-600" />
                    {vendor.address || 'Location not specified'}
                  </p>
                  <p className="flex items-center gap-2">
                    <Star size={14} className="text-yellow-500" />
                    {(vendor.rating || 0).toFixed(1)} ({vendor.reviewCount || 0} reviews)
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={14} className="text-blue-600" />
                    {vendor.phone}
                  </p>
                </div>
                <button
                  onClick={() => onVendorSelect && onVendorSelect(vendor)}
                  className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                >
                  Book Now
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

