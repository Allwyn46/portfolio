import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsapConfig'
import { useLang } from '../hooks/useLang'
import { useScrollCallback } from '../hooks/useLenisScroll'
import { translations } from '../data/translations'
import { workNavItems } from '../data/projects'

export function WorkNav({ currentUid }) {
  const lang = useLang()
  const labels = translations[lang].workNav
  const prefix = lang === 'es' ? '/es' : ''

  const rootRef = useRef(null)
  const boxRef = useRef(null)
  const navRef = useRef(null)
  const labelRef = useRef(null)
  const iconRef = useRef(null)
  const tlRef = useRef(null)
  const isOpenRef = useRef(false)
  const lastScrollRef = useRef(null)
  const deltaAccumRef = useRef(0)

  const [pastHero, setPastHero] = useState(false)
  const [lenisStopped, setLenisStopped] = useState(false)
  const [scrollingUp, setScrollingUp] = useState(false)
  const [open, setOpen] = useState(false)

  useScrollCallback(({ scroll }) => {
    const prev = lastScrollRef.current
    lastScrollRef.current = scroll
    if (prev === null) return
    const delta = scroll - prev
    if (delta === 0) return
    deltaAccumRef.current =
      Math.sign(delta) === Math.sign(deltaAccumRef.current)
        ? deltaAccumRef.current + delta
        : delta
    if (deltaAccumRef.current <= -16) {
      setScrollingUp(true)
    } else if (deltaAccumRef.current >= 16) {
      setScrollingUp(false)
      setOpen(false)
    }
  })

  useEffect(() => {
    const heroEl = document.getElementById('hero')
    if (!heroEl) return
    const io = new IntersectionObserver(
      ([entry]) => {
        const isPast = !entry.isIntersecting && entry.boundingClientRect.top < 0
        setPastHero(isPast)
        if (!isPast) setOpen(false)
      },
      { threshold: 0 }
    )
    io.observe(heroEl)
    return () => io.disconnect()
  }, [currentUid])

  useEffect(() => {
    const doc = document.documentElement
    const sync = () => {
      const stopped = doc.classList.contains('lenis-stopped')
      setLenisStopped(stopped)
      if (stopped) setOpen(false)
    }
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(doc, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  useGSAP(
    (_, contextSafe) => {
      if (!contextSafe) return
      const build = contextSafe(() => {
        const box = boxRef.current
        const nav = navRef.current
        const label = labelRef.current
        const icon = iconRef.current
        const btn = box?.querySelector('button')
        if (!box || !nav || !label || !icon || !btn) return

        const rows = nav.querySelectorAll('li')
        const bars = icon.querySelectorAll('span')
        tlRef.current?.kill()
        gsap.set([box, nav, label, icon, ...bars, ...rows], { clearProps: 'all' })

        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
        const targetW = Math.min(23.25 * rem, window.innerWidth - 2 * rem)
        gsap.set(nav, { width: targetW })

        const targetH = nav.offsetHeight + btn.offsetHeight
        const iconCenterOffset = btn.offsetWidth - (icon.offsetLeft + icon.offsetWidth / 2)
        const barOffset = 0.125 * icon.offsetHeight

        const tl = gsap.timeline({ paused: true, defaults: { duration: 0.8, ease: 'expo.out' } })
        tl.to(box, { width: targetW, height: targetH }, 0)
          .to(label, { xPercent: 110 }, 0)
          .to(icon, { x: -(targetW / 2 - iconCenterOffset) }, 0)
          .to(bars[0], { y: barOffset, rotation: 45 }, 0)
          .to(bars[1], { y: -barOffset, rotation: -45 }, 0)

        if (rows.length > 0) {
          tl.fromTo(rows, { x: (i) => -(6 + 10 * i) * rem }, { x: 0, duration: 0.7 }, 0.1)
        }
        tl.progress(isOpenRef.current ? 1 : 0)
        tlRef.current = tl
      })

      build()
      let raf = 0
      const onResize = () => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          if (!isOpenRef.current) build()
        })
      }
      window.addEventListener('resize', onResize)
      return () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('resize', onResize)
      }
    },
    { scope: rootRef, dependencies: [workNavItems.length, lang] }
  )

  useGSAP(
    () => {
      isOpenRef.current = open
      const tl = tlRef.current
      if (!tl) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tl.progress(open ? 1 : 0).pause()
        return
      }
      if (open) {
        tl.timeScale(1).play()
      } else {
        tl.timeScale(1.35).reverse()
      }
    },
    { dependencies: [open] }
  )

  const visible = pastHero && !lenisStopped && scrollingUp

  return (
    <div
      ref={rootRef}
      inert={!visible || undefined}
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center ease-base transition-transform duration-500 motion-reduce:transition-none ${
        !visible ? 'translate-y-[calc(100%+1.5rem)]' : ''
      }`}
    >
      <div
        ref={boxRef}
        className="text-foreground pointer-events-auto relative h-10 w-[11.75rem] overflow-clip bg-white"
      >
        <nav
          ref={navRef}
          id="work-nav-list"
          aria-label={labels.title}
          inert={!open || undefined}
          className="absolute bottom-10 left-0 px-4 pt-4 pb-8"
        >
          <ul
            data-lenis-prevent="true"
            className="flex max-h-[55vh] flex-col gap-4 overflow-y-auto overscroll-contain"
          >
            {workNavItems.map((item) => {
              const isCurrent = item.uid === currentUid
              const rowInner = (
                <>
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="bg-foreground/10 relative h-7 w-10 shrink-0 overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.title[lang]}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </span>
                    <span className="truncate font-medium">{item.title[lang]}</span>
                  </span>
                  <span className="shrink-0 font-medium">{item.year}</span>
                </>
              )

              return (
                <li
                  key={item.uid}
                  aria-current={isCurrent ? 'page' : undefined}
                  className="group/row relative overflow-clip"
                >
                  {isCurrent ? (
                    <span className="flex items-center justify-between gap-4 pb-4 opacity-40">
                      {rowInner}
                    </span>
                  ) : (
                    <Link
                      to={`${prefix}/${item.uid}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-4 pb-4 outline-none"
                    >
                      {rowInner}
                    </Link>
                  )}
                  <span aria-hidden="true" className="bg-foreground/30 absolute inset-x-0 bottom-0 h-px" />
                  {!isCurrent && (
                    <span
                      aria-hidden="true"
                      className="bg-foreground ease-magic absolute inset-x-0 bottom-0 h-px -translate-x-[101%] transition-transform duration-300 group-focus-within/row:translate-x-0 group-hover/row:translate-x-0 motion-reduce:transition-none"
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="work-nav-list"
          aria-label={labels.toggle}
          className="absolute inset-x-0 bottom-0 flex h-10 cursor-pointer items-center justify-between border-none px-4 outline-none"
        >
          <span className="overflow-x-clip">
            <span ref={labelRef} className="text-trim block font-medium whitespace-nowrap">
              {labels.more}
            </span>
          </span>
          <span ref={iconRef} aria-hidden="true" className="relative block size-6 shrink-0">
            <span className="absolute top-[37.5%] left-0 h-px w-full bg-current" />
            <span className="absolute top-[62.5%] left-0 h-px w-full bg-current" />
          </span>
        </button>
      </div>
    </div>
  )
}
