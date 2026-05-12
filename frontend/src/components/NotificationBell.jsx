import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getNotificationsAPI, markNotificationReadAPI, getUnreadCountAPI } from '../services/api';
import './NotificationBell.css';

const NotificationBell = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (user) fetchUnreadCount();
  }, [user]);

  const fetchUnreadCount = async () => {
    try {
      const { data } = await getUnreadCountAPI();
      setUnreadCount(data.count);
    } catch (err) {
      // Silent fail
    }
  };

  const fetchNotifications = async () => {
    try {
      const { data } = await getNotificationsAPI();
      setNotifications(data);
    } catch (err) {
      // Silent fail
    }
  };

  const handleToggle = () => {
    if (!showDropdown) fetchNotifications();
    setShowDropdown(!showDropdown);
  };

  const handleMarkRead = async (id) => {
    try {
      await markNotificationReadAPI(id);
      setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
      setUnreadCount(Math.max(0, unreadCount - 1));
    } catch (err) {
      // Silent fail
    }
  };

  if (!user) return null;

  return (
    <div className="notification-bell">
      <button className="bell-btn" onClick={handleToggle}>
        <Bell size={20} />
        {unreadCount > 0 && <span className="bell-badge">{unreadCount}</span>}
      </button>

      {showDropdown && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <span>Notifications</span>
          </div>
          <div className="notification-list">
            {notifications.length === 0 ? (
              <p className="notification-empty">No notifications yet</p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n._id}
                  className={`notification-item ${!n.read ? 'unread' : ''}`}
                  onClick={() => !n.read && handleMarkRead(n._id)}
                >
                  <p className="notification-message">{n.message}</p>
                  <span className="notification-time">
                    {new Date(n.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
