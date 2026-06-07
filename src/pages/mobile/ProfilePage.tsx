import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { Button } from '../../components/ui/Button'
import { api, type UserSession } from '../../utils/api'
import '../styles/profile.css'
import '../../components/ui/button.css'

function MenuRow({
  icon,
  label,
  onClick,
}: {
  icon: string
  label: string
  onClick?: () => void
}) {
  return (
    <button type="button" className="profile-menu__row" onClick={onClick}>
      <span className="profile-menu__left">
        <span aria-hidden>{icon}</span>
        {label}
      </span>
      <span className="profile-menu__arrow" aria-hidden>
        ›
      </span>
    </button>
  )
}

export function ProfilePage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<UserSession | null>(null)

  useEffect(() => {
    // Sync current session
    setUser(api.getCurrentUser())
    
    if (api.isAuthenticated()) {
      api.getProfile()
        .then(setUser)
        .catch((err) => console.error('Failed to sync profile:', err))
    }
  }, [])

  const handleLogout = () => {
    api.logout()
    setUser(null)
    navigate('/')
  }

  return (
    <AppLayout scroll>
      <div className="profile-page">
        <div className="profile-blur" aria-hidden />
        <div className="profile-avatar-wrap">
          <img
            src="/images/profile-avatar.png"
            alt=""
            className="profile-avatar"
            width={80}
            height={80}
          />
          <span className="profile-avatar__edit" aria-hidden>
            ✎
          </span>
        </div>
        <h1 className="profile-name">
          {user ? user.fullName : 'Guest User'}
        </h1>
        <p className="profile-greeting">
          {user ? `Welcome back, ${user.fullName.split(' ')[0]}!` : 'Please sign in to save your settings.'}
        </p>

        <p className="profile-section-label">ACCOUNT</p>
        <div className="profile-menu">
          <MenuRow
            icon="👤"
            label="Personal Information"
            onClick={() => navigate('/profile/personal')}
          />
          <MenuRow icon="🔒" label="Security" onClick={() => navigate('/profile/security')} />
        </div>

        <p className="profile-section-label">GENERAL</p>
        <div className="profile-menu">
          <MenuRow icon="⚙" label="Settings" />
          <MenuRow icon="?" label="Help Centre" />
        </div>

        <p className="profile-section-label">MANAGEMENT</p>
        <div className="profile-menu">
          <MenuRow icon="🗑" label="Delete Account" />
          {user ? (
            <MenuRow icon="↪" label="Logout" onClick={handleLogout} />
          ) : (
            <MenuRow icon="↪" label="Sign In" onClick={() => navigate('/login')} />
          )}
        </div>

        {!user && (
          <div className="profile-signup-wrap btn-stack" style={{ marginTop: '24px' }}>
            <Button onClick={() => navigate('/signup')}>Create Account</Button>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

