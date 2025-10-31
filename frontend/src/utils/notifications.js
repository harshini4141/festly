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
