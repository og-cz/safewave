import { useState, useEffect, useRef } from 'react';
import { api, type AlertNotification } from '../../utils/api';

function formatTime(createdAtStr: string): string {
  const diff = Date.now() - new Date(createdAtStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<AlertNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.getAlerts()
      .then((data) => {
        setNotifications(data);
        setUnreadCount(data.length);
      })
      .catch((err) => {
        console.error('Failed to fetch alerts:', err);
      });
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0); // Mark all as read when opening
    }
  };

  const handleDismiss = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="sw-notifications" ref={dropdownRef}>
      <button
        type="button"
        className="sw-notifications__bell"
        onClick={handleToggle}
        aria-label={`${unreadCount} unread notifications`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="sw-notifications__badge">{unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className="sw-notifications__dropdown">
          <div className="sw-notifications__header">
            <h3>Disaster Alerts</h3>
            {notifications.length > 0 && (
              <button 
                type="button" 
                className="sw-notifications__clear-all"
                onClick={() => {
                  setNotifications([]);
                  setUnreadCount(0);
                }}
              >
                Clear all
              </button>
            )}
          </div>
          <div className="sw-notifications__list">
            {notifications.length === 0 ? (
              <div className="sw-notifications__empty">No active warnings or alerts</div>
            ) : (
              notifications.map((n) => (
                <div 
                  key={n.id} 
                  className={`sw-notifications__item sw-notifications__item--${n.type}`}
                >
                  <div className="sw-notifications__item-body">
                    <p className="sw-notifications__item-text">{n.message}</p>
                    <span className="sw-notifications__item-time">{formatTime(n.created_at)}</span>
                  </div>
                  <button
                    type="button"
                    className="sw-notifications__item-dismiss"
                    onClick={(e) => handleDismiss(n.id, e)}
                    aria-label="Dismiss"
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
