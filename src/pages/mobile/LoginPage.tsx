import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell } from '../../layout/AppShell'
import { StatusBar } from '../../components/mobile/StatusBar'
import { Button } from '../../components/ui/Button'
import { api } from '../../utils/api'
import '../styles/auth.css'
import '../../components/mobile/mobile.css'
import '../../components/ui/button.css'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (api.isAuthenticated()) {
      navigate('/home', { replace: true })
    }
  }, [navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await api.login(email, password)
      navigate('/home')
    } catch (err: any) {
      setError(err.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = (provider: string) => {
    setError('')
    // Social login placeholder — would integrate OAuth in production
    alert(`${provider} sign-in is not yet configured. Please use email/password login or sign up for a new account.`)
  }

  return (
    <AppShell>
      <div className="auth">
        <StatusBar />
        <div className="blur-orb auth__orb-top" aria-hidden />
        <h1 className="auth__title">Login</h1>
        <p className="auth__subtitle">Enter your account details</p>
        
        {error && (
          <div style={{
            background: '#f3d7c9',
            border: '1px solid #f39285',
            borderRadius: '12px',
            color: '#bf0f18',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 600,
            margin: '0 16px 15px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form className="auth__form" onSubmit={handleSubmit}>
          <div className="auth__field">
            <span className="auth__field-icon" aria-hidden>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00a0ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <input
              className="input-pill"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="auth__field">
            <span className="auth__field-icon" aria-hidden>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00a0ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              className="input-pill"
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
            <button
              type="button"
              className="auth__field-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              tabIndex={-1}
            >
              {showPassword ? (
                /* Eye open icon */
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00a0ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                /* Eye off icon */
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00a0ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              )}
            </button>
          </div>
          <div className="auth__row">
            <label className="auth__remember">
              <input type="checkbox" disabled={loading} /> Remember me
            </label>
            <button type="button" className="auth__forgot" disabled={loading}>
              Forget Password
            </button>
          </div>
          <div className="auth__login-btn btn-stack" style={{ padding: 0, marginTop: 20 }}>
            <Button type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </div>
        </form>
        <div className="auth__divider-wrap">
          <hr className="auth__divider" />
          <span>Or continue with</span>
        </div>
        <div className="auth__social">
          <button
            type="button"
            className="auth__social-btn"
            aria-label="Sign in with Google"
            onClick={() => handleSocialLogin('Google')}
          >
            <svg width="24" height="24" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24.01 24.01 0 0 0 0 21.56l7.98-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
          </button>
          <button
            type="button"
            className="auth__social-btn"
            aria-label="Sign in with Apple"
            onClick={() => handleSocialLogin('Apple')}
          >
            <svg width="22" height="22" viewBox="0 0 384 512" fill="#ffffff">
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184 4 273.5c0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-62.1 24-72.5-24 1.3-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
            </svg>
          </button>
          <button
            type="button"
            className="auth__social-btn"
            aria-label="Sign in with Facebook"
            onClick={() => handleSocialLogin('Facebook')}
          >
            <svg width="22" height="22" viewBox="0 0 320 512" fill="#ffffff">
              <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/>
            </svg>
          </button>
        </div>
        <p className="auth__footer">
          Don&apos;t have an account?{' '}
          <strong onClick={() => navigate('/signup')}>Sign Up</strong>
        </p>
        <div className="blur-orb auth__orb-bottom" aria-hidden />
      </div>
    </AppShell>
  )
}

