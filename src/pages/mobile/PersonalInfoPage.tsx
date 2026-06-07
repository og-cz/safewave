import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { api } from '../../utils/api'
import '../styles/profile.css'

export function PersonalInfoPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [birthday, setBirthday] = useState('')
  const [location, setLocation] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const user = api.getCurrentUser()
    if (!user) {
      navigate('/login')
      return
    }

    setFullName(user.fullName || '')
    setEmail(user.email || '')
    setBirthday(user.birthday || '')
    setLocation(user.location || '')
    setPhone(user.phone || '')

    // Load fresh profile data
    api.getProfile()
      .then((profile) => {
        setFullName(profile.fullName || '')
        setEmail(profile.email || '')
        setBirthday(profile.birthday || '')
        setLocation(profile.location || '')
        setPhone(profile.phone || '')
      })
      .catch((err) => console.error('Failed to sync profile information:', err))
  }, [navigate])

  const handleSave = async () => {
    if (!fullName) {
      setError('Full Name is required.')
      return
    }
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      await api.updateProfile({
        fullName,
        birthday,
        location,
        phone,
      })
      setSuccess('Profile updated successfully!')
      setTimeout(() => navigate('/profile'), 1200)
    } catch (err: any) {
      setError(err.message || 'Failed to update profile.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppLayout tall scroll>
      <button type="button" className="account-back" onClick={() => navigate('/profile')}>
        ‹ ACCOUNT
      </button>
      <img src="/images/profile-avatar.png" alt="" className="account-avatar-center" width={80} height={80} />
      
      <div className="account-form">
        <h2 style={{ textAlign: 'center', fontSize: '20px', margin: '10px 0', color: '#3f3f3f' }}>Edit Profile</h2>
        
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

        <h3>PERSONAL INFORMATION</h3>
        <div className="account-card">
          <Field 
            label="Full Name" 
            value={fullName} 
            onChange={setFullName} 
            icon="👤" 
            placeholder="Enter full name" 
            disabled={loading}
          />
          <Field 
            label="Birthday" 
            value={birthday} 
            onChange={setBirthday} 
            icon="🎂" 
            placeholder="Add birthday (e.g. YYYY-MM-DD)" 
            disabled={loading}
          />
          <Field 
            label="Location" 
            value={location} 
            onChange={setLocation} 
            icon="📍" 
            placeholder="Add location" 
            disabled={loading}
          />
        </div>

        <h3>CONTACT DETAILS</h3>
        <div className="account-card">
          <Field 
            label="Email Address" 
            value={email} 
            onChange={() => {}} // Email is read-only (unique identifier)
            icon="✉" 
            placeholder="Email address" 
            disabled
          />
          <Field 
            label="Phone Number" 
            value={phone} 
            onChange={setPhone} 
            icon="📞" 
            placeholder="Add phone number" 
            disabled={loading}
          />
        </div>
      </div>

      <div className="account-actions">
        <button 
          type="button" 
          className="btn-save" 
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
        <button 
          type="button" 
          className="btn-cancel" 
          onClick={() => navigate('/profile')}
          disabled={loading}
        >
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
      <div className={`account-input${disabled && label === 'Email Address' ? ' account-input--muted' : ''}`} style={{ opacity: disabled ? 0.7 : 1 }}>
        <span aria-hidden style={{ flexShrink: 0 }}>{icon}</span>
        <input
          type="text"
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

