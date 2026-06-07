import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell } from '../../layout/AppShell'
import { StatusBar } from '../../components/mobile/StatusBar'
import { Button } from '../../components/ui/Button'
import { api } from '../../utils/api'
import '../styles/auth.css'
import '../../components/mobile/mobile.css'
import '../../components/ui/button.css'

export function SignUpPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (api.isAuthenticated()) {
      navigate('/home', { replace: true })
    }
  }, [navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await api.signup(email, password, fullName)
      navigate('/home')
    } catch (err: any) {
      setError(err.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppShell>
      <div className="auth auth--signup">
        <StatusBar />
        <div className="blur-orb auth__orb-top" aria-hidden />
        <h1 className="auth__title">Create Account</h1>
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
              👤
            </span>
            <input
              className="input-pill"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="auth__field">
            <span className="auth__field-icon" aria-hidden>
              ✉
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
              🔒
            </span>
            <input
              className="input-pill"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="auth__field">
            <span className="auth__field-icon" aria-hidden>
              🔒
            </span>
            <input
              className="input-pill"
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <label className="auth__remember" style={{ marginTop: 8, paddingLeft: 7 }}>
            <input type="checkbox" disabled={loading} /> Remember me
          </label>
          <div className="auth__login-btn btn-stack" style={{ padding: 0, marginTop: 12 }}>
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          </div>
        </form>
        <p className="auth__footer">
          Already have an account?{' '}
          <strong onClick={() => navigate('/login')}>Login</strong>
        </p>
        <div className="blur-orb auth__orb-bottom" aria-hidden />
      </div>
    </AppShell>
  )
}

