import { Fragment, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsapConfig'
import { useLang } from '../hooks/useLang'
import { timelineItems } from '../data/timeline'

function getIsMobile() {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
}

function getServerSnapshot() {
  return false
}

function subscribeMobile(cb) {
  const mql = window.matchMedia('(max-width: 767px)')
  mql.addEventListener('change', cb)
  return () => mql.removeEventListener('change', cb)
}

function calcSafeTitleWidth(edgeRatio, maxCh, side) {
  if (!(side === 'right' ? edgeRatio > 0.5 : edgeRatio < 0.5)) return undefined
  const distPct = Math.round(100 * Math.abs(edgeRatio - 0.5) * 100) / 100
  return `min(${maxCh}ch, max(0rem, calc(${distPct}vw - 3rem)))`
}

function TimelineCard({ item, lang, comingSoonLabel, startPosition, size }) {
  const [loaded, setLoaded] = useState(false)
  const title = item.title[lang]
  const alt = item.alt[lang]
  const prefix = lang === 'en' ? '/en' : ''
  const href = item.slug ? `${prefix}/${item.slug}` : null
  const isComingSoon = Boolean(title && !href)

  const rightOffsetPct = (startPosition >= 11 || startPosition <= 2) && size < 6 ? 40 : 20
  const safeRight = calcSafeTitleWidth(
    (startPosition + size - 1) / 16 + (rightOffsetPct / 100) * (size / 16),
    45,
    'right'
  )
  const safeLeft = calcSafeTitleWidth((startPosition - 1) / 16 - (size / 16) * 0.2, 43, 'left')

  const isLeft = item.titlePosition === 'left'

  const mediaBlock = (
    <div className="flex w-full items-center justify-between">
      <p data-timeline-item-year-mobile="true" className="absolute font-medium md:hidden">
        {item.year}
      </p>
      <div
        data-timeline-item-child="true"
        className="ease-magic mx-auto w-1/2 overflow-hidden bg-white/10 transition-[clip-path] duration-700 md:mx-0 md:w-full [clip-path:inset(0%_0%_0%_0%)] md:group-hover:[clip-path:inset(5%_5%_5%_5%)]"
        style={{ aspectRatio: item.aspectRatio }}
      >
        <div
          data-timeline-item-reveal="true"
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${item.blurUrl})` }}
        >
          <img
            alt={alt}
            loading="lazy"
            width={item.width}
            height={item.height}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            src={item.imageUrl}
          />
        </div>
      </div>
    </div>
  )

  const titleBlock = (
    <div
      className={`md:absolute md:top-1/2 md:-translate-y-1/2 ${
        isLeft
          ? 'max-w-[43ch] md:left-[-20%] md:max-w-[var(--timeline-title-safe-w,43ch)]'
          : `${rightOffsetPct === 40 ? 'md:right-[-40%]' : 'md:right-[-20%]'} max-w-[45ch] md:max-w-[var(--timeline-title-safe-w,45ch)]`
      }`}
      style={{ '--timeline-title-safe-w': isLeft ? safeLeft : safeRight }}
    >
      <h3
        className={`mt-8 text-center text-xl leading-[1.05] font-medium tracking-[-0.04em] text-balance [clip-path:inset(-0.3em_0_-0.3em_0)] md:mt-0 md:text-3xl ${
          isLeft ? 'md:text-left' : 'md:text-right'
        }`}
        data-scroll="true"
        data-scroll-speed="-.2"
      >
        <div className="ease-quart transition-transform delay-200 duration-600 md:translate-y-[130%] md:group-hover:translate-y-0 md:group-hover:duration-800">
          {title}
          {isComingSoon && (
            <span className="mt-2 block text-[0.5em] leading-none opacity-75">
              {comingSoonLabel}
            </span>
          )}
        </div>
      </h3>
    </div>
  )

  const wrapperClass =
    'group ease-magic relative block pb-6 transition-opacity duration-750 md:pb-0 md:hover:opacity-100 md:group-has-[[data-timeline-item]:hover]/timeline:opacity-30 md:group-has-[[data-timeline-item]:hover]/timeline:hover:opacity-100'

  if (href) {
    return (
      <Link to={href} className={wrapperClass} data-timeline-item="true">
        {mediaBlock}
        {titleBlock}
      </Link>
    )
  }

  return (
    <div className={wrapperClass} data-timeline-item="true">
      {mediaBlock}
      {titleBlock}
    </div>
  )
}

function DesktopTimeline({ title, comingSoonLabel, lang }) {
  const rootRef = useRef(null)
  const lineRef = useRef(null)

  useGSAP(
    () => {
      if (!rootRef.current) return
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const updateLine = () => {
        if (!rootRef.current || !lineRef.current) return
        const rect = rootRef.current.getBoundingClientRect()
        const centerY = window.innerHeight / 2
        const firstYearEl = rootRef.current.querySelector('[data-timeline-year]')
        const firstYearOffset = firstYearEl
          ? Math.max(
              firstYearEl.getBoundingClientRect().top -
                rect.top +
                firstYearEl.getBoundingClientRect().height / 2,
              0
            )
          : 0
        const winH = window.innerHeight
        const threshold = centerY - firstYearOffset
        let height = 0
        if (firstYearOffset > 0 && rect.top > threshold && winH !== threshold) {
          height = firstYearOffset * Math.min(Math.max((winH - rect.top) / (winH - threshold), 0), 1)
        } else {
          height = centerY - rect.top
        }
        height = Math.min(Math.max(height, 0), rect.height)
        gsap.set(lineRef.current, { height })
      }

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom center',
        onUpdate: updateLine,
        onRefresh: updateLine,
      })
      updateLine()

      const years = gsap.utils.toArray('[data-timeline-year]', rootRef.current)
      const setYearOpacity = (el, active) => {
        gsap.to(el, { opacity: active ? 1 : 0.4, duration: 0.2, overwrite: 'auto' })
      }
      const syncYearOpacity = (el) => {
        const r = el.getBoundingClientRect()
        const active = r.top + r.height / 2 <= window.innerHeight / 2
        gsap.set(el, { opacity: active ? 1 : 0.4 })
      }
      years.forEach((el) => {
        syncYearOpacity(el)
        ScrollTrigger.create({
          trigger: el,
          start: 'center center',
          end: 'bottom top',
          onEnter: () => setYearOpacity(el, true),
          onLeaveBack: () => setYearOpacity(el, false),
          onRefresh: () => syncYearOpacity(el),
        })
      })

      if (!prefersReduced) {
        gsap.utils.toArray('[data-timeline-item]', rootRef.current).forEach((item) => {
          const reveal = item.querySelector('[data-timeline-item-reveal]')
          const img = item.querySelector('[data-timeline-item-reveal] img')
          if (reveal && img) {
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: item,
                  start: 'top bottom',
                  end: 'center center',
                  scrub: true,
                },
              })
              .fromTo(reveal, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'sine.inOut' }, 0)
              .fromTo(img, { yPercent: -30 }, { yPercent: 0, ease: 'sine.inOut' }, 0)
          }
        })

        gsap.to('[data-timeline="tip"]', {
          rotate: 2610,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
          },
        })
      }
    },
    { scope: rootRef }
  )

  return (
    <div ref={rootRef} className="group/timeline relative min-h-screen overflow-x-clip" id="obras">
      <div className="pt-6 pb-43">
        <h2
          className="reveal-words text-5xl leading-none tracking-[-0.05em] md:text-[7rem]"
          data-split="words"
          data-split-mask="words"
          data-scroll="true"
          data-scroll-offset="30%"
        >
          {title}
        </h2>
      </div>
      <div className="pointer-events-none absolute top-0 left-1/2 z-20 h-full w-px -translate-x-1/2 bg-white/20" />
      <div
        ref={lineRef}
        className="pointer-events-none absolute top-0 left-1/2 z-30 w-px -translate-x-1/2 bg-white"
        style={{ height: '0%' }}
      >
        <div
          data-timeline="tip"
          className="absolute bottom-0 left-1/2 -mb-1 h-2 w-2 origin-center -translate-x-1/2 rotate-45 bg-white"
        />
      </div>
      <div className="grid-auto-rows-auto grid grid-cols-16 gap-4 pb-6 md:gap-0">
        {timelineItems.map((item, idx) => (
          <Fragment key={`${item.year}-${idx}`}>
            <div
              className="relative"
              style={{
                gridRowStart: idx + 1,
                gridColumn: `span ${item.columnSpan} / span ${item.columnSpan}`,
                gridColumnStart: item.columnStart,
              }}
            >
              <TimelineCard
                item={item}
                lang={lang}
                comingSoonLabel={comingSoonLabel}
                startPosition={item.columnStart}
                size={item.columnSpan}
              />
            </div>
            <div
              className="pointer-events-none relative col-span-16 col-start-1 flex items-center justify-center"
              style={{ gridRowStart: idx + 1 }}
            >
              <div data-timeline-year="true" className="text-lg font-medium tracking-tight opacity-40 md:text-3xl">
                {item.year}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}

function MobileTimeline({ title, comingSoonLabel, lang }) {
  const rootRef = useRef(null)
  const lineRef = useRef(null)

  useGSAP(
    () => {
      if (!rootRef.current) return
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const updateLine = () => {
        if (!rootRef.current || !lineRef.current) return
        const rect = rootRef.current.getBoundingClientRect()
        const height = Math.min(Math.max(window.innerHeight / 2 - rect.top, 0), rect.height)
        gsap.set(lineRef.current, { height })
      }

      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom center',
        onUpdate: updateLine,
        onRefresh: updateLine,
      })
      updateLine()

      if (!prefersReduced) {
        const deactivate = (yearEl, revealEl, titleEl, childEl) => {
          gsap.to(yearEl, { opacity: 0.4 })
          gsap.to(titleEl, { opacity: 0 })
          gsap.to(childEl, { scale: 1 })
          gsap.to(revealEl, { opacity: 0.4, clipPath: 'inset(0% 0% 0% 0%)' })
        }
        const activate = (yearEl, revealEl, titleEl, childEl) => {
          gsap.to(yearEl, { opacity: 1 })
          gsap.to(titleEl, { opacity: 1 })
          gsap.to(childEl, { scale: 1.3 })
          gsap.to(revealEl, { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' })
        }

        gsap.utils.toArray('[data-timeline-item]', rootRef.current).forEach((item) => {
          const child = item.querySelector('[data-timeline-item-child]')
          const reveal = item.querySelector('[data-timeline-item-reveal]')
          const titleEl = item.querySelector('[data-timeline-item] h3')
          const yearEl = item.querySelector('[data-timeline-item-year-mobile]')
          if (reveal && titleEl && child && yearEl) {
            gsap.set(reveal, { clipPath: 'inset(0% 0% 100% 0%)' })
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: item,
                  start: 'top center',
                  end: 'bottom center',
                  toggleActions: 'play none none none',
                  onEnter: () => activate(yearEl, reveal, titleEl, child),
                  onLeave: () => deactivate(yearEl, reveal, titleEl, child),
                  onEnterBack: () => activate(yearEl, reveal, titleEl, child),
                  onLeaveBack: () => deactivate(yearEl, reveal, titleEl, child),
                },
              })
              .fromTo(child, { scale: 1 }, { scale: 1.3, duration: 0.6 }, 0)
              .fromTo(titleEl, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0)
              .fromTo(yearEl, { opacity: 0.4 }, { opacity: 1, duration: 0.6 }, 0)
          }
        })

        gsap.to('[data-timeline="tip"]', {
          rotate: 2610,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true,
          },
        })
      }

      const onResize = () => ScrollTrigger.refresh()
      window.addEventListener('resize', onResize)
      const ro = new ResizeObserver(onResize)
      ro.observe(document.body)
      if (rootRef.current) ro.observe(rootRef.current)

      return () => {
        window.removeEventListener('resize', onResize)
        ro.disconnect()
      }
    },
    { scope: rootRef }
  )

  return (
    <div ref={rootRef} className="group/timeline relative min-h-screen overflow-x-clip" id="obras">
      <div className="pt-6 pb-43">
        <h2
          className="reveal-words text-5xl leading-none tracking-[-0.05em] md:text-[7rem]"
          data-split="words"
          data-split-mask="words"
          data-scroll="true"
          data-scroll-offset="30%"
        >
          {title}
        </h2>
      </div>
      <div className="pointer-events-none absolute top-0 left-1/2 z-20 h-full w-px -translate-x-1/2 bg-white/20" />
      <div
        ref={lineRef}
        className="pointer-events-none absolute top-0 left-1/2 z-30 w-px -translate-x-1/2 bg-white"
        style={{ height: '0%' }}
      >
        <div
          data-timeline="tip"
          className="absolute bottom-0 left-1/2 -mb-1 h-2 w-2 origin-center -translate-x-1/2 rotate-45 bg-white"
        />
      </div>
      <div className="grid-auto-rows-auto grid grid-cols-16 gap-4 pb-6 md:gap-0">
        {timelineItems.map((item, idx) => (
          <div
            key={`${item.year}-${idx}`}
            className="relative"
            style={{ gridRowStart: idx + 1, gridColumn: 'span 16 / span 16', gridColumnStart: 1 }}
          >
            <TimelineCard
              item={item}
              lang={lang}
              comingSoonLabel={comingSoonLabel}
              startPosition={1}
              size={16}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function Timeline({ title, comingSoonLabel }) {
  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, getServerSnapshot)
  const lang = useLang()

  return isMobile ? (
    <MobileTimeline title={title} comingSoonLabel={comingSoonLabel} lang={lang} />
  ) : (
    <DesktopTimeline title={title} comingSoonLabel={comingSoonLabel} lang={lang} />
  )
}
