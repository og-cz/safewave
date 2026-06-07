import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { SafeWaveHeader } from '../../components/shared/SafeWaveHeader'
import '../styles/rivers.css'

export function RiversPage() {
  const navigate = useNavigate()

  return (
    <AppLayout embeddedHeader scroll>
      <SafeWaveHeader />
      <div className="rivers-page">
        <nav className="rivers-tabs" aria-label="Monitoring type">
          <button type="button" className="rivers-tabs__active">
            Rivers
          </button>
          <button type="button" onClick={() => navigate('/flood-report')}>Flood</button>
          <button type="button" onClick={() => navigate('/rainfall')}>Rainfall</button>
        </nav>
        <section className="rivers-advisory">
          <span className="rivers-advisory__badge">ADVISORY</span>
          <div className="rivers-advisory__head">
            <img src="/images/pagasa-icon.png" alt="" width={25} height={25} />
            <span className="rivers-advisory__title">PAGASA Forecast</span>
          </div>
          <p>
            75–150 mm rainfall expected in the next 24 hours. Areas including Pasig and Marikina are
            at moderate to high flood risk. Residents in low-lying and riverside communities are
            advised to monitor updates and prepare for possible evacuation.
          </p>
        </section>
        <div className="rivers-weather">
          <div className="rivers-weather__card">
            <img src="/images/thermometer.png" alt="" width={20} height={20} />
            <div className="rivers-weather__val">27°C</div>
            <div className="rivers-weather__lbl">Temperature</div>
          </div>
          <div className="rivers-weather__card">
            <img src="/images/wind-56586a.png" alt="" width={20} height={20} />
            <div className="rivers-weather__val">22 km/h</div>
            <div className="rivers-weather__lbl">Wind Speed</div>
          </div>
          <div className="rivers-weather__card">
            <img src="/images/stormy.png" alt="" width={20} height={20} />
            <div className="rivers-weather__val">150–200 mm</div>
            <div className="rivers-weather__lbl">Expected rain</div>
          </div>
        </div>
        <Basin
          name="Marikina River Basin"
          variant="marikina"
          stations={[
            { label: 'Sto. Niño', level: 'HIGH', fill: 'high', m1: '20.1 m', m2: '15 m' },
            { label: 'San Mateo', level: 'MOD', fill: 'mod', m1: '20.1 m', m2: '15 m' },
          ]}
        />
        <Basin
          name="Pasig River Basin"
          variant="pasig"
          stations={[
            { label: 'Napindan', level: 'MOD', fill: 'mod', m1: '15.6 m', m2: '10 m' },
            { label: 'Guadalupe Bridge', level: 'NORM', fill: 'norm', m1: '15.6 m', m2: '10 m' },
          ]}
        />
      </div>
    </AppLayout>
  )
}

function Basin({
  name,
  variant,
  stations,
}: {
  name: string
  variant: 'marikina' | 'pasig'
  stations: { label: string; level: string; fill: string; m1: string; m2: string }[]
}) {
  return (
    <article className={`river-basin river-basin--${variant}`}>
      <div className="river-basin__head">{name}</div>
      {stations.map((s) => (
        <div key={s.label}>
          <div className="river-station">
            <span>{s.label}</span>
            <span>
              <span className={`river-station__badge badge-${s.fill}`}>{s.level}</span> {s.m1}
            </span>
          </div>
          <div className="river-basin__track">
            <div className={`river-basin__fill river-basin__fill--${s.fill}`} />
          </div>
          <div className="river-station river-station--secondary">
            <span />
            <span>{s.m2}</span>
          </div>
        </div>
      ))}
    </article>
  )
}
