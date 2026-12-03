import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../lib/gsapConfig'
import { getLenisInstance } from '../hooks/useLenisScroll'
import { Divider } from './Divider'
import { Navbar } from './Navbar'

const SEGMENT_BASE = 'https://www.eladiodieste.com/images/hero/segments'
const IMAGE_ASPECT = 2000 / 1328

const lerp = (a, b, t) => a + (b - a) * t
const blend70 = (from, target) => ({
  x: from.x + (target.x - from.x) * 0.7,
  y: from.y + (target.y - from.y) * 0.7,
  scale: from.scale + (target.scale - from.scale) * 0.7,
})

const SEGMENTS = [
  { name: 'bg', from: { x: -1, y: -0.98, scale: 1.02 }, mid: { x: 4.38, y: -6.64, scale: 1.103 }, to: { x: 7.07, y: -9.47, scale: 1.145 } },
  { name: 'inf-4', from: { x: 0, y: 0, scale: 1 }, mid: { x: 4.38, y: -8.14, scale: 1.103 }, to: { x: 6.57, y: -12.21, scale: 1.155 } },
  { name: 'inf-3', from: { x: 0, y: 0, scale: 1 }, mid: { x: 4.38, y: -6.3, scale: 1.103 }, to: { x: 6.57, y: -9.45, scale: 1.155 } },
  { name: 'inf-2', from: { x: 0, y: 0, scale: 1 }, mid: { x: 4.38, y: -5.15, scale: 1.103 }, to: { x: 6.57, y: -7.73, scale: 1.155 } },
  { name: 'inf-1', from: { x: 0, y: 0, scale: 1 }, mid: { x: 4.38, y: -4.92, scale: 1.103 }, to: { x: 6.57, y: -7.38, scale: 1.155 } },
  { name: 'centro', from: { x: 0, y: -1.98, scale: 1 }, mid: { x: 4.38, y: -4.32, scale: 1.103 }, to: { x: 6.57, y: -5.49, scale: 1.155 } },
  { name: 'sup-1', from: { x: 0, y: 0, scale: 1 }, mid: { x: 4.38, y: -4.92, scale: 1.103 }, to: { x: 6.57, y: -7.38, scale: 1.155 } },
  { name: 'sup-2', from: { x: 0, y: 0, scale: 1 }, mid: { x: 4.38, y: -5.38, scale: 1.103 }, to: { x: 6.57, y: -8.07, scale: 1.155 } },
  { name: 'sup-3', from: { x: 0, y: 0, scale: 1 }, mid: { x: 4.38, y: -8.14, scale: 1.103 }, to: { x: 6.57, y: -12.21, scale: 1.155 } },
  { name: 'sup-4', from: { x: 0, y: 0, scale: 1 }, mid: { x: 6.87, y: -10.6, scale: 1.153 }, to: { x: 10.31, y: -15.9, scale: 1.23 } },
  { name: 'sup-5', from: { x: 0, y: 0, scale: 1 }, mid: { x: 10.84, y: 3.83, scale: 1.232 }, to: { x: 16.26, y: 5.75, scale: 1.348 } },
].map(({ name, from, mid, to }) => ({
  name,
  from,
  mid: blend70(from, mid),
  to: blend70(from, to),
}))

let hasPlayedIntro = false

function interpolateLayer({ from, mid, to }, progress) {
  const clamped = Math.min(Math.max(progress, 0), 1.5)
  const [a, b, t] = clamped <= 1 ? [from, mid, clamped] : [mid, to, (clamped - 1) / 0.5]
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    scale: lerp(a.scale, b.scale, t),
  }
}

function drawHeroFrame(ctx, bitmaps, size, progress) {
  const { width, height, dpr } = size
  if (!width || !height) return

  const baseW = Math.max(1.02 * width, 1.06 * height * IMAGE_ASPECT)
  const baseH = baseW / IMAGE_ASPECT

  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width * dpr, height * dpr)

  for (let i = 0; i < SEGMENTS.length; i++) {
    const img = bitmaps[i]
    if (!img) continue
    const { x, y, scale } = interpolateLayer(SEGMENTS[i], progress)
    const drawW = baseW * scale
    const drawH = baseH * scale
    const centerX = width / 2 + (x / 100) * baseW
    const centerY = baseH / 2 + (y / 100) * baseH
    ctx.drawImage(img, (centerX - drawW / 2) * dpr, (centerY - drawH / 2) * dpr, drawW * dpr, drawH * dpr)
  }

  const overlayAlpha = 0.3 * (1 - Math.min(Math.max(progress, 0), 1.5) / 1.5)
  if (overlayAlpha > 0) {
    ctx.fillStyle = `rgba(0, 0, 0, ${overlayAlpha})`
    ctx.fillRect(0, 0, width * dpr, height * dpr)
  }
}

export function Hero({ t }) {
  const sectionRef = useRef(null)
  const sceneRef = useRef(null)
  const canvasRef = useRef(null)
  const bitmapsRef = useRef([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (hasPlayedIntro || ready || window.location.hash) {
      if (window.location.hash) hasPlayedIntro = true
      return
    }
    const raf = requestAnimationFrame(() => getLenisInstance()?.stop())
    return () => cancelAnimationFrame(raf)
  }, [ready])

  useEffect(() => {
    const imgs = Array.from(sceneRef.current?.querySelectorAll('img') ?? [])
    let cancelled = false

    const safety = setTimeout(() => {
      if (!cancelled) setReady(true)
    }, 3500)

    Promise.all(
      imgs.map(async (img) => {
        try {
          if (!img.complete) {
            await new Promise((res) => {
              img.addEventListener('load', res, { once: true })
              img.addEventListener('error', res, { once: true })
            })
          }
          if (img.naturalWidth === 0) return null
          await img.decode().catch(() => {})
          if (typeof createImageBitmap === 'function') {
            return await createImageBitmap(img)
          }
          return img
        } catch {
          return img.complete && img.naturalWidth > 0 ? img : null
        }
      })
    ).then((loaded) => {
      clearTimeout(safety)
      if (cancelled) {
        loaded.forEach((b) => {
          if (typeof ImageBitmap !== 'undefined' && b instanceof ImageBitmap) b.close()
        })
        return
      }
      bitmapsRef.current = loaded
      setReady(true)
    })

    return () => {
      cancelled = true
      clearTimeout(safety)
      bitmapsRef.current.forEach((b) => {
        if (typeof ImageBitmap !== 'undefined' && b instanceof ImageBitmap) b.close()
      })
      bitmapsRef.current = []
    }
  }, [])

  useGSAP(
    () => {
      if (!sectionRef.current || !ready) return
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d', { alpha: false })
      if (!canvas || !ctx) return

      const split = SplitText.create('[data-line]', {
        tag: 'span',
        type: 'chars',
        mask: 'chars',
        charsClass: 'char',
        propIndex: true,
        autoSplit: true,
      })

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced) {
        gsap.set(sectionRef.current, { visibility: 'visible' })
        document.querySelector('[data-hero-divider]')?.classList.add('is-inview')
        hasPlayedIntro = true
        getLenisInstance()?.start()
      } else {
        gsap
          .timeline({ paused: false })
          .set(sectionRef.current, { visibility: 'visible' })
          .fromTo(sceneRef.current, { scale: 1.4 }, { scale: 1.2, duration: 1, ease: 'power4.out' }, 0)
          .to(sceneRef.current, { scale: 1, duration: 2, ease: 'power4.inOut' }, 1)
          .fromTo(
            '[data-scene-wrapper]',
            { clipPath: 'inset(100% 100% 100% 100%)' },
            { clipPath: 'inset(48% 46% 48% 46%)', duration: 1, ease: 'power4.out' },
            0
          )
          .from(split.chars, { duration: 2, x: '1em', ease: 'power4.inOut', stagger: { each: 0.01, from: 'start' } }, 1)
          .fromTo(
            '[data-scene-wrapper]',
            { clipPath: 'inset(48% 46% 48% 46%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 2, ease: 'power4.inOut' },
            '<'
          )
          .call(() => {
            document.querySelector('[data-hero-divider]')?.classList.add('is-inview')
          }, null, '<50%')
          .from('[data-hero-nav] > *', { xPercent: 50, autoAlpha: 0, duration: 0.6, ease: 'magic', stagger: 0.15 }, '<')
          .fromTo('[data-year]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease: 'power4.inOut' }, '<50%')
          .call(() => {
            if (!hasPlayedIntro) {
              hasPlayedIntro = true
              getLenisInstance()?.start()
            }
          }, null, '-=0.8')
      }

      const size = { width: 0, height: 0, dpr: 1 }
      const state = { progress: 0 }
      const render = () => drawHeroFrame(ctx, bitmapsRef.current, size, state.progress)
      const updateSize = () => {
        size.width = canvas.clientWidth
        size.height = canvas.clientHeight
        size.dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = Math.round(size.width * size.dpr)
        canvas.height = Math.round(size.height * size.dpr)
        render()
      }

      updateSize()
      const ro = new ResizeObserver(updateSize)
      ro.observe(canvas)

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=150%',
            scrub: true,
          },
        })

        scrollTl
          .to(state, { progress: 1.5, duration: 1.5, onUpdate: render }, 0)
          .to('[data-line="1"]', { xPercent: -110, duration: 0.45 }, 0)
          .to('[data-line="2"]', { xPercent: 110, duration: 0.45 }, 0)
          .to('[data-hero-navwrap]', { autoAlpha: 0, duration: 0.45 }, 0)
          .fromTo('[data-year]', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.45, immediateRender: false }, 0)
      })

      return () => {
        ro.disconnect()
        mm.revert()
        split.revert()
        document.querySelector('[data-hero-divider]')?.classList.remove('is-inview')
      }
    },
    { scope: sectionRef, dependencies: [ready] }
  )

  return (
    <>
      <h1 className="sr-only">{t.hero.srTitle}</h1>
      <section ref={sectionRef} className="text-background invisible relative h-[250lvh]">
        <div className="sticky top-0 h-lvh overflow-hidden">
          <div className="absolute inset-0 overflow-hidden" data-scene-wrapper="true">
            <div ref={sceneRef} aria-hidden="true" className="absolute inset-0">
              <canvas ref={canvasRef} className="absolute inset-0 size-full" />
              <div className="hidden">
                {SEGMENTS.map(({ name }) => (
                  <picture key={name}>
                    <source
                      media="(max-width: 767px)"
                      srcSet={`${SEGMENT_BASE}/${name}-1000.webp`}
                      width={1000}
                      height={664}
                    />
                    <img
                      src={`${SEGMENT_BASE}/${name}.webp`}
                      alt=""
                      width={2000}
                      height={1328}
                      crossOrigin="anonymous"
                      fetchPriority="high"
                    />
                  </picture>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 h-svh overflow-hidden">
          <div className="px-global absolute inset-0 flex items-center">
            <div className="w-full" data-hero-navwrap="true">
              <Divider reveal scroll={false} data-hero-divider="true" />
              <Navbar className="pointer-events-auto overflow-hidden tracking-[-0.001em]" data-hero-nav="true" />
            </div>
          </div>

          <div className="px-global relative flex h-full flex-col justify-between py-8">
            <div aria-hidden="true" className="text-trim text-[36vw] tracking-[-0.075em] md:-ml-6 md:text-[20vw]">
              <span data-line="1" className="inline-block">
                {t.hero.line1}
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div className="text-trim hidden text-xs md:block" data-year="true">
                {t.hero.year}
              </div>
              <div
                aria-hidden="true"
                className="text-trim text-right text-[36vw] tracking-[-0.075em] md:text-[20vw]"
              >
                <span data-line="2" className="inline-block">
                  {t.hero.line2}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
