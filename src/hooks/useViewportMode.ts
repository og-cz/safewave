import { useEffect, useState } from 'react'

export type ViewportMode = 'mobile' | 'desktop'

const DESKTOP_MIN = 900

export function useViewportMode(): ViewportMode {
  const [mode, setMode] = useState<ViewportMode>(() =>
    typeof window !== 'undefined' && window.innerWidth >= DESKTOP_MIN ? 'desktop' : 'mobile',
  )

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_MIN}px)`)
    const update = () => setMode(mq.matches ? 'desktop' : 'mobile')
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return mode
}
