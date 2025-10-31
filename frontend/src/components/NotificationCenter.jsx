import React from 'react';
import { Bell, X, CheckCircle, AlertCircle, Info, Star } from 'lucide-react';

export default function NotificationCenter({ userId }) {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [notifications, setNotifications] = React.useState([]);

  React.useEffect(() => {
    loadNotifications();
  }, [userId]);

  const loadNotifications = () => {
    const allNotifications = JSON.parse(localStorage.getItem('festly_notifications') || '[]');
    const userNotifications = allNotifications.filter(n => n.userId === userId);
    setNotifications(userNotifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (notificationId) => {
    const allNotifications = JSON.parse(localStorage.getItem('festly_notifications') || '[]');
    const updated = allNotifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('festly_notifications', JSON.stringify(updated));
    loadNotifications();
  };

  const markAllAsRead = () => {
    const allNotifications = JSON.parse(localStorage.getItem('festly_notifications') || '[]');
    const updated = allNotifications.map(n => 
      n.userId === userId ? { ...n, read: true } : n
    );
    localStorage.setItem('festly_notifications', JSON.stringify(updated));
    loadNotifications();
  };

  const clearNotification = (notificationId) => {
    const allNotifications = JSON.parse(localStorage.getItem('festly_notifications') || '[]');
    const updated = allNotifications.filter(n => n.id !== notificationId);
    localStorage.setItem('festly_notifications', JSON.stringify(updated));
    loadNotifications();
  };

  const getIcon = (type) => {
    switch (type) {
      case 'booking': return <CheckCircle size={20} className="text-blue-500" />;
      case 'review': return <Star size={20} className="text-yellow-500" />;
      case 'alert': return <AlertCircle size={20} className="text-red-500" />;
      default: return <Info size={20} className="text-gray-500" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors"
      >
        <Bell size={24} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowDropdown(false)}
          />
          <div className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-2xl z-50 border-2 border-gray-200 max-h-[500px] overflow-hidden flex flex-col">
            <div className="p-4 border-b-2 border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-purple-600 hover:text-purple-800 font-medium"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
            </div>
            
            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <Bell size={48} className="mx-auto mb-3 text-gray-300" />
                  <p>No notifications yet</p>
                </div>
              ) : (
                notifications.map(notification => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onMarkAsRead={markAsRead}
                    onClear={clearNotification}
                    getIcon={getIcon}
                  />
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function NotificationItem({ notification, onMarkAsRead, onClear, getIcon }) {
  return (
    <div
      className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
        !notification.read ? 'bg-purple-50' : ''
      }`}
    >
      <div className="flex gap-3">
        <div className="flex-shrink-0 mt-1">
          {getIcon(notification.type)}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm ${!notification.read ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
            {notification.message}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(notification.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {!notification.read && (
            <button
              onClick={() => onMarkAsRead(notification.id)}
              className="text-purple-600 hover:text-purple-800 text-xs"
              title="Mark as read"
            >
              <CheckCircle size={16} />
            </button>
          )}
          <button
            onClick={() => onClear(notification.id)}
            className="text-gray-400 hover:text-red-600 text-xs"
            title="Clear"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper function to create notifications
export function createNotification(userId, type, message) {
  const allNotifications = JSON.parse(localStorage.getItem('festly_notifications') || '[]');
  const newNotification = {
    id: Date.now(),
    userId,
    type,
    message,
    read: false,
    createdAt: new Date().toISOString()
  };
  allNotifications.push(newNotification);
  localStorage.setItem('festly_notifications', JSON.stringify(allNotifications));
}
