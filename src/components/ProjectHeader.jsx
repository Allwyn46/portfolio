import { useEffect, useRef } from 'react'
import { useScrollCallback } from '../hooks/useLenisScroll'
import { Navbar } from './Navbar'
import { Divider } from './Divider'

export function ProjectHeader({ dark = false }) {
  const headerRef = useRef(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    el.dataset.dark = String(dark)
    return () => {
      if (!dark) delete el.dataset.dark
      delete el.dataset.hide
    }
  }, [dark])

  useScrollCallback(({ scroll, progress }) => {
    const el = headerRef.current
    if (!el) return
    el.dataset.dark = dark ? 'true' : String(scroll > 0.02 * window.innerHeight)
    el.dataset.hide = String(progress >= 0.08)
  })

  return (
    <header
      ref={headerRef}
      data-dark={String(dark)}
      className="data-[dark=true]:text-foreground fixed top-0 left-0 z-50 w-full text-white transition-all duration-300 data-[hide=true]:-translate-y-full"
    >
      <div className="px-global">
        <Navbar className="gap-8 py-4 md:py-3" />
        <Divider reveal={false} scroll={false} />
      </div>
    </header>
  )
}
