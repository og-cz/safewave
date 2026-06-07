import { useNavigate, useLocation } from 'react-router-dom'
import './mobile.css'

const items = [
  { path: '/home', label: 'Home', icon: 'home' },
  { path: '/rivers', label: 'Map', icon: 'map' },
  { path: '/profile', label: 'Account', icon: 'account' },
] as const

function NavIcon({ type, active }: { type: string; active: boolean }) {
  const c = active ? '#00A0FF' : '#3F3F3F'
  if (type === 'home') {
    return (
      <svg width="19" height="20" viewBox="0 0 19 20" fill="none">
        <path
          d="M1.5 7.5L9.26 1.5L16.5 7.5V17.5C16.5 18.05 16.05 18.5 15.5 18.5H3.5C2.95 18.5 2.5 18.05 2.5 17.5V7.5Z"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (type === 'map') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M1 5L7 2L13 5L19 2V15L13 18L7 15L1 18V5Z"
          stroke={c}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7 2V15M13 5V18" stroke={c} strokeWidth="1.8" />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="6" r="3.5" stroke={c} strokeWidth="1.8" />
      <path
        d="M3 18C3 14.13 6.13 11 10 11C13.87 11 17 14.13 17 18"
        stroke={c}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="bottom-nav">
      {items.map((item) => {
        const active = location.pathname.startsWith(item.path)
        return (
          <button
            key={item.path}
            type="button"
            className={`bottom-nav__item${active ? ' bottom-nav__item--active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <NavIcon type={item.icon} active={active} />
            <span className="bottom-nav__label">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

