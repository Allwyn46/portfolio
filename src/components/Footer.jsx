import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsapConfig'
import { useLang } from '../hooks/useLang'
import { translations } from '../data/translations'
import { Divider } from './Divider'

const FOOTER_LINK_CLASS =
  "inline-flex items-center gap-[0.5em] before:content-[''] before:block before:size-[0.625em] before:shrink-0 before:rounded-full before:scale-0 before:bg-transparent before:transition-[background-color_0.3s_ease-in-out,transform_0.3s_var(--ease-magic)] hover:before:scale-100 hover:before:bg-current"

const PATTERNS = [
  { width: 1408, height: 211 },
  { width: 1408, height: 871.161 },
]

function TitleMaskWordmark() {
  const imageRefs = useRef([])
  const svgRefs = useRef([])
  const [loadImage, setLoadImage] = useState(false)

  useEffect(() => {
    if (loadImage) return
    const svgs = svgRefs.current.filter(Boolean)
    if (!svgs.length) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoadImage(true)
          io.disconnect()
        }
      },
      { rootMargin: '200% 0px' }
    )
    svgs.forEach((svg) => io.observe(svg))
    return () => io.disconnect()
  }, [loadImage])

  useGSAP(() => {
    const imgs = imageRefs.current.filter(Boolean)
    const svgs = svgRefs.current
    if (!imgs.length) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const tweens = imgs.map((img, i) => {
      const trigger = svgs[i] ?? img
      const travel = PATTERNS[i]?.height ?? 0
      return gsap.fromTo(
        img,
        { y: 0 },
        {
          y: travel,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1.25,
          },
        }
      )
    })

    const ro = new ResizeObserver(() => ScrollTrigger.refresh())
    ro.observe(document.body)
    svgs.forEach((s) => s && ro.observe(s))

    return () => {
      tweens.forEach((t) => t.scrollTrigger?.kill())
      ro.disconnect()
    }
  }, {})

  const maskUrl = loadImage ? 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1408&q=80' : undefined

  return (
    <>
      <div className="hidden md:block">
        <svg
          ref={(el) => (svgRefs.current[0] = el)}
          viewBox="0 0 1408 211"
          className="h-auto w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern id="imagePatternDesktop" patternUnits="userSpaceOnUse" width={1408} height={211}>
              <image
                ref={(el) => (imageRefs.current[0] = el)}
                href={maskUrl}
                x="0"
                y={-211}
                width={1408}
                height={422}
                preserveAspectRatio="xMidYMid slice"
              />
            </pattern>
          </defs>
          <g fill="url(#imagePatternDesktop)">
            <text
              x="0"
              y="188"
              fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
              fontSize="238"
              fontWeight="500"
              letterSpacing="-14"
            >
              Allwyn Dev
            </text>
          </g>
        </svg>
      </div>
      <div className="md:hidden">
        <svg
          ref={(el) => (svgRefs.current[1] = el)}
          viewBox="0 0 1408 871.161"
          className="h-auto w-full"
          aria-hidden="true"
        >
          <defs>
            <pattern id="imagePatternMobile" patternUnits="userSpaceOnUse" width={1408} height={871.161}>
              <image
                ref={(el) => (imageRefs.current[1] = el)}
                href={maskUrl}
                x="0"
                y={-871.161}
                width={1408}
                height={1742.322}
                preserveAspectRatio="xMidYMid slice"
              />
            </pattern>
          </defs>
          <g fill="url(#imagePatternMobile)">
            <text
              x="0"
              y="340"
              fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
              fontSize="410"
              fontWeight="500"
              letterSpacing="-24"
            >
              Allwyn
            </text>
            <text
              x="0"
              y="790"
              fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
              fontSize="410"
              fontWeight="500"
              letterSpacing="-24"
            >
              Dev
            </text>
          </g>
        </svg>
      </div>
    </>
  )
}

export function Footer({ enableColorTransition = false }) {
  const footerRef = useRef(null)
  const lang = useLang()
  const t = translations[lang]

  useGSAP(
    () => {
      if (!enableColorTransition) {
        document.body.classList.remove('is-footer-inview')
        return
      }
      if (!footerRef.current) return
      const st = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top center',
        end: 'bottom top',
        onEnter: () => document.body.classList.add('is-footer-inview'),
        onLeaveBack: () => document.body.classList.remove('is-footer-inview'),
      })
      return () => {
        st.kill()
        document.body.classList.remove('is-footer-inview')
      }
    },
    { dependencies: [enableColorTransition] }
  )

  return (
    <footer ref={footerRef} className="h-dvh overflow-hidden md:h-screen">
      <div className="px-global flex h-full w-full flex-col justify-between gap-16 pt-6 pb-6">
        <p
          className="reveal-lines text-3xl leading-none tracking-tight md:max-w-[66%] md:text-5xl"
          data-scroll="true"
          data-split="lines"
        >
          {t.footer.quote}
        </p>
        <div className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4 text-sm leading-[1.05] tracking-tight md:items-center md:text-[1.0625rem]">
            <p className="flex flex-col gap-6 md:flex-row md:gap-1.5">
              <span>
                {t.footer.madeBy}{' '}
                <a
                  href="#vida"
                  className="transition-opacity duration-300 hover:opacity-60"
                >
                  Allwyn
                </a>
                <span className="hidden md:inline">.</span>
              </span>
              <span>{t.footer.copyrightPrefix} ©2026</span>
            </p>
            <div className="flex flex-col items-end gap-6 text-right md:flex-row md:items-center">
              <a href="#obras" className={FOOTER_LINK_CLASS}>
                {t.nav.work}
              </a>
              <a href="#carrera" className={FOOTER_LINK_CLASS}>
                {t.footer.contact}
              </a>
            </div>
          </div>
          <Divider reveal scroll />
          <TitleMaskWordmark />
        </div>
      </div>
    </footer>
  )
}
