import { Navigate, Route, Routes } from 'react-router-dom'
import { WelcomePage } from './pages/mobile/WelcomePage'
import { LoginPage } from './pages/mobile/LoginPage'
import { SignUpPage } from './pages/mobile/SignUpPage'
import { HomePage } from './pages/mobile/HomePage'
import { RiversPage } from './pages/mobile/RiversPage'
import { PreparationPage } from './pages/mobile/PreparationPage'
import { ProfilePage } from './pages/mobile/ProfilePage'
import { PersonalInfoPage } from './pages/mobile/PersonalInfoPage'
import { SecurityPage } from './pages/mobile/SecurityPage'
import { EvacPage } from './pages/EvacPage'
import { RainfallPage } from './pages/mobile/RainfallPage'
import { FloodReportPage } from './pages/mobile/FloodReportPage'
import './layout/app-shell.css'
import './components/ui/button.css'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/rivers" element={<RiversPage />} />
      <Route path="/rainfall" element={<RainfallPage />} />
      <Route path="/flood-report" element={<FloodReportPage />} />
      <Route path="/preparation" element={<PreparationPage />} />
      <Route path="/evac" element={<EvacPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/profile/personal" element={<PersonalInfoPage />} />
      <Route path="/profile/security" element={<SecurityPage />} />
      {/* Legacy redirects */}
      <Route path="/m" element={<Navigate to="/" replace />} />
      <Route path="/m/*" element={<Navigate to="/" replace />} />
      <Route path="/web/*" element={<Navigate to="/home" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
