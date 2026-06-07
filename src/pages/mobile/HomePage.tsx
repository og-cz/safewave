import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../components/mobile/MobileLayout'
import { SafeWaveHeader } from '../../components/shared/SafeWaveHeader'
import { InteractiveMapPreview } from '../../components/shared/InteractiveMapPreview'
import '../styles/home.css'

const cards = [
  {
    title: 'Water Levels',
    sub: '14 stations live',
    bg: '#A8D5E2',
    path: '/rivers',
    icon: 'water',
  },
  {
    title: 'Flood Report',
    sub: 'Community Input',
    bg: '#F4A460',
    path: '/home',
    icon: 'report',
  },
  {
    title: 'Evacuation',
    sub: 'NDRRMC',
    bg: '#E26D5C',
    path: '/evac',
    icon: 'evac',
  },
  {
    title: 'Preparation',
    sub: 'Safety List',
    bg: '#B6E296',
    path: '/preparation',
    icon: 'prep',
  },
] as const

function CardIcon({ type }: { type: string }) {
  const paths: Record<string, string> = {
    water: 'M6 18V8l4-6 4 6v10M4 14h12',
    report: 'M10 2a6 6 0 016 6v2h1a2 2 0 012 2v8H3V10a2 2 0 012-2h1V8a6 6 0 016-6z',
    evac: 'M10 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-10-8-10V6l8-4z',
    prep: 'M4 6h12v2H4V6zm0 4h12v8H4v-8zm3 2v4h6v-4H7z',
  }
  return (
    <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d={paths[type] ?? paths.water}
        stroke="#1E2939"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HomePage() {
  const navigate = useNavigate()

  return (
    <AppLayout embeddedHeader scroll>
      <SafeWaveHeader />
      <div className="home-page">
        <section className="home-alert" aria-label="Flood alert">
          <div className="home-alert__icon" aria-hidden>
            !
          </div>
          <div>
            <div className="home-alert__title">RED ALERT!</div>
            <div className="home-alert__meta">
              <span className="home-alert__badge">+2.4m</span>
              <span className="home-alert__river">Marikina River</span>
            </div>
          </div>
        </section>

        <h2 className="home-section-title">Flood Risk by District</h2>
        <div className="home-districts">
          <div className="home-district home-district--high">
            <span className="home-district__name">Marikina</span>
            <span className="home-district__level">HIGH</span>
          </div>
          <div className="home-district home-district--mod">
            <span className="home-district__name">Pasig</span>
            <span className="home-district__level">MOD</span>
          </div>
          <div className="home-district home-district--norm">
            <span className="home-district__name">Taguig</span>
            <span className="home-district__level">NORMAL</span>
          </div>
        </div>

        <h2 className="home-section-title">NCR Flood Map</h2>
        <div style={{ padding: '0 14px' }}>
          <InteractiveMapPreview />
        </div>

        <div className="home-cards">
          {cards.map((c) => (
            <button
              key={c.title}
              type="button"
              className="home-card"
              onClick={() => navigate(c.path)}
            >
              <div className="home-card__icon" style={{ background: c.bg }}>
                <CardIcon type={c.icon} />
              </div>
              <div className="home-card__title">{c.title}</div>
              <div className="home-card__sub">{c.sub}</div>
            </button>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
