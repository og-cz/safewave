import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { SafeWaveHeader } from '../../components/shared/SafeWaveHeader'
import '../styles/rivers.css'
import '../styles/dashboard-shared.css'

export function RainfallPage() {
  const navigate = useNavigate();

  return (
    <AppLayout embeddedHeader scroll>
      <SafeWaveHeader showSubtitle={false} />
      <div className="rivers-page">
        <nav className="rivers-tabs" aria-label="Monitoring type">
          <button type="button" onClick={() => navigate('/rivers')}>Rivers</button>
          <button type="button" onClick={() => navigate('/flood-report')}>Flood</button>
          <button type="button" className="rivers-tabs__active">Rainfall</button>
        </nav>

        <div className="rainfall-warning-banner">
          <span className="warning-banner__icon">🌧️</span>
          <p className="warning-banner__text">
            Accumulated rainfall last 6hrs. PAGASA warning: heavy to intense rain continues.
          </p>
        </div>

        <div className="rainfall-weather-widget">
          <div className="weather-widget__left">
            <div className="weather-icon-label">
              <span className="weather-icon">⛈️</span>
              <span className="weather-label">Rainy</span>
            </div>
            <h1 className="weather-temp">30°</h1>
          </div>
          <div className="weather-widget__right">
            <div className="weather-date">Today SUN 12:31</div>
            <div className="weather-location">Manila, Philippines</div>
          </div>
        </div>

        <div className="air-quality-card">
          <div className="card-header">
            <span className="aq-title">☁️ Air Quality • Mod</span>
            <span className="aq-date">Saturday, 2 May</span>
          </div>
          <div className="aq-grid">
            <div className="aq-col">
              <span className="col-icon">☔</span>
              <div className="col-value">30<span className="unit">%</span></div>
              <span className="col-label">Chance of Rain</span>
            </div>
            <div className="aq-col">
              <span className="col-icon">🌀</span>
              <div className="col-value">20 <span className="unit-small">km/h</span></div>
              <span className="col-label">Wind</span>
            </div>
            <div className="aq-col">
              <span className="col-icon">💧</span>
              <div className="col-value">80<span className="unit">%</span></div>
              <span className="col-label">Humidity</span>
            </div>
          </div>
        </div>

        <div className="forecast-card">
          <h3 className="forecast-title">7-Day Forecast</h3>
          <div className="forecast-grid">
            {[
              {d: 'Mon', t: '18°', i: '⛈️'}, 
              {d: 'Tues', t: '18°', i: '⛈️'}, 
              {d: 'Wed', t: '18°', i: '🌧️'}, 
              {d: 'Thurs', t: '18°', i: '🌥️'}, 
              {d: 'Fri', t: '18°', i: '☁️'}, 
              {d: 'Sat', t: '18°', i: '⛅'}, 
              {d: 'Sun', t: '18°', i: '☀️'}
            ].map((item, idx) => (
              <div className="forecast-day" key={idx}>
                <span className="day-name">{item.d}</span>
                <span className="day-icon">{item.i}</span>
                <span className="day-temp">{item.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
