import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsapConfig'
import { ImageCredits } from './ImageCredits'

export function StackDeck({ items }) {
  const stackRef = useRef(null)
  const reversed = [...items].reverse()
  const count = items.length

  useGSAP(
    () => {
      const el = stackRef.current
      if (!el) return
      const slides = gsap.utils.toArray(el.querySelectorAll('[data-stack-viewport] > div')).reverse()
      if (slides.length < 2) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const makeTimeline = (stOverrides) =>
        gsap.timeline({
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            scrub: true,
            invalidateOnRefresh: true,
            snap: { snapTo: 1 / (slides.length - 1), duration: 0.8, ease: 'magic' },
            ...stOverrides,
          },
        })

      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px)', () => {
        const tl = makeTimeline({ end: `+=${(slides.length - 1) * 100}%`, pin: true, pinType: 'transform' })
        slides.slice(0, -1).forEach((slide, i) => {
          const next = slides[i + 1]
          const layer = next.querySelector('[data-stack-layer]')
          const img = slide.querySelector(':scope img')
          const caption = next.querySelector('[data-stack-caption]')
          tl.to(slide, { clipPath: 'inset(0 0 100% 0)' })
            .to(img, { yPercent: -15 }, '<')
            .from(next, { yPercent: 15 }, '<')
            .fromTo(layer, { autoAlpha: 0.9 }, { autoAlpha: 0 }, '<')
            .from(caption, { yPercent: -100 }, '<')
        })
      })

      mm.add('(max-width: 767px)', () => {
        const tl = makeTimeline({ end: 'bottom bottom', scrub: 0.3 })
        slides.slice(0, -1).forEach((slide, i) => {
          const next = slides[i + 1]
          const media = slide.querySelector('[data-stack-media]')
          const mediaInner = slide.querySelector('[data-stack-media-inner]')
          const img = slide.querySelector('[data-stack-media] img')
          const nextImg = next.querySelector('[data-stack-media] img')
          const caption = slide.querySelector('[data-stack-caption]')
          tl.to(media, { yPercent: -100 })
            .to(mediaInner, { yPercent: 100 }, '<')
            .to(img, { yPercent: -15 }, '<')
            .from(nextImg, { yPercent: 15 }, '<')
            .to(caption, { yPercent: 100 }, '<')
        })
      })

      return () => mm.revert()
    },
    { scope: stackRef, dependencies: [count] }
  )

  return (
    <div
      id="stack"
      ref={stackRef}
      className="relative h-(--stack-height) md:h-screen"
      style={{ '--stack-height': `${100 * count}svh` }}
    >
      <div data-stack-viewport="true" className="sticky top-0 h-dvh md:h-full">
        {reversed.map((item, idx) => (
          <div
            key={item.src}
            className="absolute inset-0 flex flex-col overflow-hidden md:flex-row md:items-center md:justify-center"
          >
            <div
              data-stack-media="true"
              className="relative h-[60%] w-full shrink-0 overflow-hidden will-change-transform md:absolute md:inset-0 md:h-auto"
            >
              <div data-stack-media-inner="true" className="absolute inset-0 will-change-transform">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  width={2880}
                  height={1800}
                  decoding="async"
                  className="h-full w-full object-cover md:h-[130%] md:w-full"
                />
                {item.credits && <ImageCredits text={item.credits} offset="0%" />}
              </div>
            </div>

            <div
              data-stack-caption="true"
              className="bg-background text-primary flex h-[40%] shrink-0 flex-col overflow-auto p-4 leading-[1.2em] font-medium tracking-tight will-change-transform md:absolute md:bottom-0 md:left-0 md:h-auto md:max-w-xl md:bg-transparent md:text-white"
            >
              <div className="my-auto flex flex-col gap-4">
                <p>[0{count - idx}]</p>
                {item.description && <p>{item.description}</p>}
              </div>
            </div>

            {idx !== count - 1 && (
              <div data-stack-layer="true" className="absolute inset-0 bg-transparent md:bg-black" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
