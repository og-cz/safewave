import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useViewportMode } from '../hooks/useViewportMode'
import { Sidebar } from '../components/desktop/Sidebar'
import './app-shell.css'

type Props = {
  children: ReactNode
  tall?: boolean
  scroll?: boolean
}

export function AppShell({ children, tall, scroll }: Props) {
  const mode = useViewportMode()
  const location = useLocation()
  const frameClass = [
    'app-frame',
    tall && 'app-frame--tall',
    scroll && 'app-frame--scroll',
  ]
    .filter(Boolean)
    .join(' ')

  const isAuthPage = ['/', '/login', '/signup'].includes(location.pathname)

  if (mode === 'desktop' && !isAuthPage) {
    return (
      <div className="app-shell app-shell--desktop">
        <span className="app-shell__mode" aria-hidden>
          PC view
        </span>
        <div className="desktop-layout">
          <Sidebar />
          <div className="desktop-content">
            <div className={frameClass}>{children}</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <span className="app-shell__mode" aria-hidden>
        {mode === 'desktop' ? 'PC view' : 'Mobile view'}
      </span>
      <div className={frameClass}>{children}</div>
    </div>
  )
}

