import type { ReactNode } from 'react'
import { AppShell } from '../../layout/AppShell'
import { StatusBar } from './StatusBar'
import { BottomNav } from './BottomNav'
import './mobile.css'

type Props = {
  children: ReactNode
  showNav?: boolean
  tall?: boolean
  scroll?: boolean
  /** When true, page renders its own header with status bar (e.g. SafeWaveHeader) */
  embeddedHeader?: boolean
}

export function AppLayout({
  children,
  showNav = true,
  tall,
  scroll,
  embeddedHeader,
}: Props) {
  return (
    <AppShell tall={tall} scroll={scroll}>
      {!embeddedHeader && <StatusBar />}
      {children}
      {showNav && <BottomNav />}
    </AppShell>
  )
}

/** @deprecated Use AppLayout */
export const MobileLayout = AppLayout
