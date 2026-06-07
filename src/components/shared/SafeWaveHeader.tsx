import { StatusBar } from '../mobile/StatusBar'
import { NotificationBell } from './NotificationBell'
import '../../components/mobile/mobile.css'

type Props = {
  showSubtitle?: boolean
}

export function SafeWaveHeader({ showSubtitle = true }: Props) {
  return (
    <header className="sw-header">
      <StatusBar />
      <div className="sw-header__row">
        <div style={{ display: 'flex', alignItems: 'center', gap: '13px' }}>
          <img
            src="/images/header-avatar.png"
            alt=""
            className="sw-header__avatar"
            width={42}
            height={42}
          />
          <div>
            <div className="sw-header__title">SafeWave</div>
            {showSubtitle && <div className="sw-header__subtitle">Live Monitoring</div>}
          </div>
        </div>
        <NotificationBell />
      </div>
    </header>
  )
}

