import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, SplitText } from '../lib/gsapConfig'

let lenisInstance = null
const scrollListeners = new Set()

export function getLenisInstance() {
  return lenisInstance
}

export function useScrollCallback(callback) {
  const cbRef = useRef(callback)
  useLayoutEffect(() => {
    cbRef.current = callback
  })
  useEffect(() => {
    const handler = (data) => cbRef.current(data)
    scrollListeners.add(handler)
    return () => {
      scrollListeners.delete(handler)
    }
  }, [])
}

export function useScrollController() {
  const { pathname, hash } = useLocation()

  // Lenis lifecycle
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })
    lenisInstance = lenis

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    if (!window.location.hash) {
      window.scrollTo(0, 0)
    }

    const onScroll = (e) => {
      ScrollTrigger.update()
      scrollListeners.forEach((fn) => fn(e))
    }
    lenis.on('scroll', onScroll)

    const update = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisInstance = null
    }
  }, [pathname])

  // Hash anchor smooth scroll
  useEffect(() => {
    const scrollToHash = (targetHash) => {
      if (!targetHash || targetHash === '#') return
      const target = document.querySelector(targetHash)
      if (target && lenisInstance) {
        lenisInstance.scrollTo(target, { duration: 2 })
      } else if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }

    if (hash) {
      requestAnimationFrame(() => scrollToHash(hash))
    }

    const handleClick = (e) => {
      const link = e.target.closest('a')
      if (!link) return
      const href = link.getAttribute('href')
      if (!href || !href.includes('#')) return
      const hashIdx = href.indexOf('#')
      const targetHash = href.slice(hashIdx)
      if (!targetHash || targetHash === '#') return
      const url = new URL(href, window.location.origin)
      if (url.pathname === window.location.pathname && document.querySelector(targetHash)) {
        e.preventDefault()
        scrollToHash(targetHash)
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [pathname, hash])

  // Image loaded class + [data-scroll] IntersectionObserver + [data-scroll-speed] + [data-split]
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Image load tracking for .reveal-image
    document.querySelectorAll('.reveal-image').forEach((container) => {
      const img = container.querySelector('img')
      const markLoaded = () => container.classList.add('is-loaded')
      if (!img) {
        markLoaded()
      } else if (img.complete && img.naturalWidth > 0) {
        markLoaded()
      } else {
        img.addEventListener('load', markLoaded, { once: true })
        img.addEventListener('error', markLoaded, { once: true })
      }
    })

    // Intersection observers grouped by offset
    const observers = []
    const groups = new Map()

    document.querySelectorAll('[data-scroll]').forEach((el) => {
      const offset = el.dataset.scrollOffset || '0%'
      const repeat = el.dataset.scrollRepeat === 'true'
      const key = `${offset}|${repeat}`
      if (!groups.has(key)) groups.set(key, { offset, repeat, elements: [] })
      groups.get(key).elements.push(el)
    })

    groups.forEach(({ offset, repeat, elements }) => {
      if (prefersReduced) {
        elements.forEach((el) => el.classList.add('is-inview'))
        return
      }
      const parsed = parseFloat(offset) || 0
      const rootMargin = `0px 0px -${parsed}% 0px`
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-inview')
              if (!repeat) io.unobserve(entry.target)
            } else if (repeat) {
              entry.target.classList.remove('is-inview')
            }
          })
        },
        { rootMargin, threshold: 0 }
      )
      elements.forEach((el) => io.observe(el))
      observers.push(io)
    })

    // Scroll speed parallax
    const speedTweens = []
    if (!prefersReduced) {
      document.querySelectorAll('[data-scroll-speed]').forEach((el) => {
        const speed = parseFloat(el.dataset.scrollSpeed || '0')
        if (!speed) return
        const distance = speed * -120
        const tween = gsap.fromTo(
          el,
          { y: -distance / 2 },
          {
            y: distance / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
        speedTweens.push(tween)
      })
    }

    // SplitText
    let cancelled = false
    const splits = []
    document.fonts.ready.then(() => {
      if (cancelled) return
      requestAnimationFrame(() => {
        if (cancelled) return
        document.querySelectorAll('[data-split]').forEach((el) => {
          const type = (el.dataset.split || 'lines').toLowerCase()
          const mask = (el.dataset.splitMask || type).toLowerCase()
          const split = new SplitText(el, {
            tag: 'span',
            type,
            mask,
            charsClass: 'char',
            wordsClass: 'word',
            linesClass: 'line',
            propIndex: true,
            autoSplit: true,
            onSplit: () => {
              requestAnimationFrame(() => ScrollTrigger.refresh())
            },
          })
          splits.push(split)
        })
        ScrollTrigger.refresh()
      })
    })

    return () => {
      cancelled = true
      observers.forEach((io) => io.disconnect())
      speedTweens.forEach((t) => {
        t.scrollTrigger?.kill()
        t.kill()
      })
      splits.forEach((s) => s.revert())
    }
  }, [pathname])
}
