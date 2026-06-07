import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell } from '../../layout/AppShell'
import { StatusBar } from '../../components/mobile/StatusBar'
import { Button } from '../../components/ui/Button'
import { api } from '../../utils/api'
import '../../components/ui/button.css'
import '../styles/welcome.css'

export function WelcomePage() {
  const navigate = useNavigate()

  useEffect(() => {
    if (api.isAuthenticated()) {
      navigate('/home', { replace: true })
    }
  }, [navigate])

  return (
    <AppShell>
      <div className="welcome">
        <StatusBar />
        <div className="welcome__bg" aria-hidden />
        <div className="welcome__orb" aria-hidden />
        <div className="welcome__logo-wrap">
          <img
            src="/images/logo-text-5c94a4.png"
            alt="SafeWave"
            className="welcome__logo-text"
          />
          <img
            src="/images/logo-icon.png"
            alt=""
            className="welcome__logo-icon"
          />
        </div>
        <div className="welcome__actions btn-stack">
          <Button onClick={() => navigate('/login')}>Sign In</Button>
          <Button variant="outline" onClick={() => navigate('/signup')}>
            Create Account
          </Button>
        </div>
      </div>
    </AppShell>
  )
}
