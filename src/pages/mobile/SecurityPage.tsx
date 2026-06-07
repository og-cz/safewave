import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { api } from '../../utils/api'
import '../styles/profile.css'

export function SecurityPage() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    if (!password) {
      setError('Password cannot be empty.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await api.updateProfile({ password })
      setSuccess('Password updated successfully!')
      setPassword('')
      setConfirmPassword('')
      setTimeout(() => navigate('/profile'), 1200)
    } catch (err: any) {
      setError(err.message || 'Failed to update password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout scroll>
      <button type="button" className="account-back" onClick={() => navigate('/profile')} disabled={loading}>
        ‹ SECURITY
      </button>
      <div className="security-icon" aria-hidden>
        🔐
      </div>
      <div className="account-form">
        <h2 style={{ textAlign: 'center', fontSize: '20px', margin: '10px 0', color: '#3f3f3f' }}>Security Settings</h2>

        {error && (
          <div style={{
            background: '#f3d7c9',
            border: '1px solid #f39285',
            borderRadius: '12px',
            color: '#bf0f18',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 600,
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            background: '#e1ffe3',
            border: '1px solid #b6e196',
            borderRadius: '12px',
            color: '#2b753a',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 600,
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            {success}
          </div>
        )}

        <h3>SECURITY DETAILS</h3>
        <div className="account-card">
          <Field
            label="New Password"
            value={password}
            onChange={setPassword}
            icon="🔒"
            placeholder="Enter new password"
            disabled={loading}
          />
          <Field
            label="Confirm New Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            icon="🔒"
            placeholder="Confirm new password"
            disabled={loading}
          />
        </div>
      </div>
      <div className="account-actions">
        <button type="button" className="btn-save" onClick={handleSave} disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </button>
        <button type="button" className="btn-cancel" onClick={() => navigate('/profile')} disabled={loading}>
          Cancel
        </button>
      </div>
    </AppLayout>
  )
}

function Field({
  label,
  value,
  onChange,
  icon,
  placeholder,
  disabled,
}: {
  label: string
  value: string
  onChange: (val: string) => void
  icon: string
  placeholder?: string
  disabled?: boolean
}) {
  return (
    <div className="account-field">
      <label>{label}</label>
      <div className="account-input" style={{ opacity: disabled ? 0.7 : 1 }}>
        <span aria-hidden style={{ flexShrink: 0 }}>{icon}</span>
        <input
          type="password"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          style={{
            border: 'none',
            outline: 'none',
            background: 'transparent',
            width: '100%',
            fontFamily: 'inherit',
            fontSize: 'inherit',
            color: 'inherit',
          }}
        />
      </div>
    </div>
  )
}
