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

const ELADIO_PATHS = (
  <>
    <path d="M260.838 56.457C297.435 56.457 316.442 75.7483 316.442 105.82V174.759C316.442 187.241 317.011 196.604 318.146 207.101H294.598C293.463 200.292 292.896 192.915 292.612 184.404C284.101 199.724 264.81 210.221 244.384 210.221C216.865 210.221 193.034 194.05 193.034 166.248C193.034 136.744 214.879 125.112 243.532 120.856L273.32 116.316C284.952 114.614 291.761 110.359 291.761 99.8623C291.761 85.9611 278.995 76.3154 260.838 76.3154C240.412 76.3155 227.361 86.8126 225.092 103.551H199.843C203.247 76.0321 224.525 56.4571 260.838 56.457ZM466.193 207.101H440.661V181C432.718 197.738 414.277 210.221 392.148 210.221C353.566 210.221 328.317 176.745 328.316 133.339C328.316 89.9331 353.566 56.4561 392.148 56.4561C414.277 56.4561 432.718 68.9395 440.661 85.6777V0H466.193V207.101ZM596.616 56.457C636.901 56.457 664.987 88.2309 664.987 133.339C664.987 178.447 636.901 210.221 596.616 210.221C556.331 210.221 528.245 178.447 528.245 133.339C528.245 88.2309 556.331 56.4571 596.616 56.457ZM138.729 23.5479H26.1006V89.082H127.381V112.345H26.1006V183.553H138.729V207.101H0V0H138.729V23.5479ZM179.363 207.101H153.83V0H179.363V207.101ZM514.858 207.1H489.326V59.5771H514.858V207.1ZM291.761 129.935C289.208 131.069 286.371 131.637 282.967 132.204L249.49 138.161C231.05 141.566 217.149 146.956 217.148 164.829C217.148 181.567 230.483 190.646 247.788 190.646C271.619 190.645 291.761 175.893 291.761 149.51V129.935ZM397.822 77.166C370.587 77.1661 353.85 99.8626 353.85 133.339C353.85 166.815 370.587 189.511 397.822 189.511C425.057 189.511 441.796 166.815 441.796 133.339C441.796 99.8625 425.057 77.166 397.822 77.166ZM596.616 77.167C569.949 77.1671 553.494 99.8625 553.494 133.339C553.494 166.815 569.949 189.511 596.616 189.511C623 189.511 639.738 166.815 639.738 133.339C639.738 99.8625 623 77.167 596.616 77.167ZM516.277 30.3564H487.907V2.27051H516.277V30.3564Z" />
  </>
)

const DIESTE_PATHS = (
  <>
    <path d="M784.894 0C847.591 0.000151393 888.159 40.5699 888.159 103.551C888.159 166.531 847.59 207.1 784.894 207.101H716.238V0H784.894ZM1008.39 56.457C1049.52 56.457 1072.5 88.2306 1072.5 129.083C1072.5 131.92 1072.22 134.757 1071.65 138.445H963.849C965.551 172.205 984.558 189.795 1008.39 189.795C1029.38 189.795 1043.28 178.731 1047.26 161.709H1070.24C1065.41 190.646 1041.58 210.221 1008.39 210.221C968.104 210.221 940.018 179.014 940.018 133.622C940.018 89.0817 968.955 56.4571 1008.39 56.457ZM1134.31 56.457C1170.05 56.457 1190.76 75.4647 1193.88 103.551H1168.92C1166.65 86.8126 1154.45 76.3154 1134.31 76.3154C1116.15 76.3154 1103.1 85.6774 1103.1 99.2949C1103.1 109.792 1109.91 114.614 1121.54 116.884L1158.99 124.544C1182.25 129.367 1195.59 142.134 1195.59 163.979C1195.59 191.781 1169.77 210.221 1137.15 210.221C1099.98 210.221 1075.87 190.079 1072.75 161.709H1098.28C1100.83 179.298 1115.3 190.362 1137.15 190.362C1155.59 190.362 1170.62 181 1170.62 165.964C1170.62 154.332 1164.38 148.091 1150.2 145.254L1113.88 137.878C1093.74 133.622 1078.7 124.26 1078.7 100.997C1078.7 76.3154 1101.4 56.457 1134.31 56.457ZM1343.88 56.457C1385.02 56.457 1408 88.2306 1408 129.083C1408 131.92 1407.72 134.757 1407.15 138.445H1299.34C1301.05 172.205 1320.05 189.795 1343.88 189.795C1364.88 189.795 1378.78 178.731 1382.75 161.709H1405.73C1400.91 190.646 1377.08 210.221 1343.88 210.221C1303.6 210.221 1275.51 179.014 1275.51 133.622C1275.51 89.0817 1304.45 56.4571 1343.88 56.457ZM1238.18 59.5771H1275.63V80.2871H1238.18V165.964C1238.18 180.432 1244.71 185.823 1258.04 185.823H1275.63V207.101H1251.52C1228.54 207.101 1213.22 195.753 1213.22 168.802V80.2871H1188.82V59.5771H1213.22V22.4131H1238.18V59.5771ZM926.631 207.1H901.099V59.5771H926.631V207.1ZM742.906 183.553H784.042C832.838 183.553 860.64 152.063 860.641 103.551C860.641 54.7547 832.838 23.5479 784.042 23.5479H742.906V183.553ZM1008.11 77.167C983.14 77.167 968.671 95.3232 964.983 120.005H1047.82C1047.54 97.0254 1034.21 77.1671 1008.11 77.167ZM1343.6 77.167C1318.64 77.167 1304.17 95.3232 1300.48 120.005H1383.32C1383.04 97.0254 1369.7 77.1672 1343.6 77.167ZM928.05 30.3564H899.68V2.27051H928.05V30.3564Z" />
  </>
)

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

  const maskUrl = loadImage ? 'https://www.eladiodieste.com/images/title-mask.jpg' : undefined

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
            {ELADIO_PATHS}
            {DIESTE_PATHS}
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
            <g transform="scale(2.117293)">{ELADIO_PATHS}</g>
            <g transform="translate(0 446.75) scale(2.011429) translate(-720 0)">{DIESTE_PATHS}</g>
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
                  href="https://www.hellohello.is"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-opacity duration-300 hover:opacity-60"
                >
                  ++hellohello
                </a>
                <span className="hidden md:inline">.</span>
              </span>
              <span>{t.footer.copyrightPrefix} ©2026</span>
            </p>
            <div className="flex flex-col items-end gap-6 text-right md:flex-row md:items-center">
              <a
                href="https://www.hellohello.is/privacy-policy"
                target="_blank"
                rel="noreferrer noopener"
                className={FOOTER_LINK_CLASS}
              >
                {t.footer.privacy}
              </a>
              <a
                href="https://www.hellohello.is/contact"
                target="_blank"
                rel="noreferrer noopener"
                className={FOOTER_LINK_CLASS}
              >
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
