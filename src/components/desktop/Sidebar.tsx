import { useNavigate, useLocation } from 'react-router-dom';
import { api } from '../../utils/api';

const menuItems = [
  { path: '/home', label: 'Home Dashboard', icon: '🏠' },
  { path: '/rivers', label: 'River Monitoring', icon: '🌊' },
  { path: '/flood-report', label: 'Flood Reports', icon: '📋' },
  { path: '/rainfall', label: 'Rainfall & Weather', icon: '🌧️' },
  { path: '/evac', label: 'Evacuation & Hotlines', icon: '🏢' },
  { path: '/preparation', label: 'Preparedness Guide', icon: '✅' },
  { path: '/profile', label: 'My Account', icon: '👤' },
] as const;

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = api.getCurrentUser();

  const handleLogout = () => {
    api.logout();
    navigate('/');
  };

  return (
    <aside className="sw-sidebar">
      <div className="sw-sidebar__brand" onClick={() => navigate('/home')}>
        <img
          src="/images/logo-icon.png"
          alt="SafeWave Logo"
          className="sw-sidebar__logo-icon"
          width={36}
          height={36}
        />
        <div className="sw-sidebar__brand-text">
          <span className="sw-sidebar__brand-title">SafeWave</span>
          <span className="sw-sidebar__brand-sub">NCR MONITOR</span>
        </div>
      </div>

      <nav className="sw-sidebar__nav">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path !== '/home' && location.pathname.startsWith(item.path));
          return (
            <button
              key={item.path}
              type="button"
              className={`sw-sidebar__item ${isActive ? 'sw-sidebar__item--active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="sw-sidebar__item-icon" aria-hidden>{item.icon}</span>
              <span className="sw-sidebar__item-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sw-sidebar__footer">
        {currentUser ? (
          <div className="sw-sidebar__user">
            <img
              src="/images/profile-avatar.png"
              alt="Avatar"
              className="sw-sidebar__user-avatar"
              width={36}
              height={36}
            />
            <div className="sw-sidebar__user-info">
              <span className="sw-sidebar__user-name">{currentUser.fullName}</span>
              <button
                type="button"
                className="sw-sidebar__logout"
                onClick={handleLogout}
              >
                Sign out
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="sw-sidebar__login-btn"
            onClick={() => navigate('/login')}
          >
            Sign In
          </button>
        )}
      </div>
    </aside>
  );
}
