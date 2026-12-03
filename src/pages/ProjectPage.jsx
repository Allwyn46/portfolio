import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger, Flip } from '../lib/gsapConfig'
import { useLang } from '../hooks/useLang'
import { projects } from '../data/projects'
import { SeoMeta } from '../components/SeoMeta'
import { ProjectHeader } from '../components/ProjectHeader'
import { Divider } from '../components/Divider'
import { ImageCredits } from '../components/ImageCredits'
import { ThreeColumnsImages } from '../components/ThreeColumnsImages'
import { StackDeck } from '../components/StackDeck'
import { WorkNav } from '../components/WorkNav'
import { Footer } from '../components/Footer'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage({ uid }) {
  const lang = useLang()
  const project = projects[uid]
  const heroRef = useRef(null)

  const data = project?.[lang]

  useGSAP(
    () => {
      const hero = heroRef.current
      if (!hero || !data) return
      const target = hero.querySelector('[data-target]')
      const credits = hero.querySelector('[data-hero-credits]')
      const zones = gsap.utils.toArray(hero.querySelectorAll('[data-zone]'))
      if (!target || zones.length < 2) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      let tl = null
      const build = () => {
        tl?.kill()
        gsap.set(target, { clearProps: 'all' })
        gsap.set(zones, { clearProps: 'width' })

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: zones[0],
            start: 'center center',
            endTrigger: zones[zones.length - 1],
            end: 'center 35%',
            scrub: true,
          },
        })

        zones.forEach((zone, idx) => {
          const nextZone = zones[idx + 1]
          if (!nextZone || !tl) return
          const dist =
            nextZone.getBoundingClientRect().top +
            nextZone.offsetHeight / 2 -
            (zone.getBoundingClientRect().top + zone.offsetHeight / 2)
          tl.add(Flip.fit(target, nextZone, { duration: dist, ease: 'base.inOut' }))
          tl.from(nextZone, { width: 0, duration: dist, ease: 'base.inOut' }, '<')
        })
      }

      build()

      let creditsTrigger = null
      if (credits) {
        creditsTrigger = ScrollTrigger.create({
          trigger: zones[0],
          start: 'center center',
          endTrigger: zones[zones.length - 1],
          end: 'center 35%',
          onUpdate: (self) => {
            gsap.set(credits, { opacity: self.progress > 0 ? 0 : 1 })
          },
        })
      }

      ScrollTrigger.addEventListener('refreshInit', build)
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', build)
        creditsTrigger?.kill()
        tl?.kill()
      }
    },
    { scope: heroRef, dependencies: [uid, lang] }
  )

  if (!project || !data) {
    return <NotFoundPage />
  }

  return (
    <>
      <SeoMeta
        lang={lang}
        title={data.seo.title}
        description={data.seo.description}
        ogImage={data.seo.ogImage}
      />
      <ProjectHeader />
      <main>
        <section id="hero" ref={heroRef} className="overflow-x-clip">
          <div className="relative flex h-lvh items-center justify-center" data-zone="true">
            <div className="z-10 h-full w-full" data-target="true">
              <img
                src={data.heroImage.src}
                width={2880}
                height={1800}
                alt={data.heroImage.alt}
                id="hero-image"
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <ImageCredits
              text={data.heroImage.credits}
              className="absolute right-2 bottom-2 z-10"
              offset="0%"
              data-hero-credits="true"
            />
          </div>

          <div className="container">
            <div className="pt-20 pb-64">
              <div className="grid-default">
                <div className="col-span-12 md:col-span-8">
                  <h1
                    className="reveal-words text-6xl leading-none font-medium tracking-[-0.05em] md:text-[6rem]"
                    data-split="words"
                    data-split-mask="words"
                    data-scroll="true"
                    data-scroll-offset="30%"
                  >
                    {data.title}, <div className="inline-block aspect-16/10 h-[0.73em]" data-zone="true" />{' '}
                    {data.locationShort}
                  </h1>
                </div>
                <div className="col-span-12 flex justify-end md:col-span-4">
                  <p
                    className="reveal-chars text-7xl leading-none font-medium tracking-[-0.05em] md:text-[7rem]"
                    data-scroll="true"
                    data-split="chars"
                    data-split-mask="chars"
                    data-scroll-offset="60%"
                  >
                    → {project.year}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <Divider />
          <div className="grid-default pt-8 pb-24 md:pb-48">
            <div className="col-span-12 md:col-span-6">
              <p
                className="reveal-lines text-2xl leading-none font-medium tracking-[-0.04em] md:text-[2rem]"
                data-scroll="true"
                data-split="lines"
                data-scroll-offset="20%"
              >
                {data.introPrimary}
              </p>
            </div>
            <div className="col-span-12 md:col-span-3 md:col-start-10">
              <p
                className="reveal-lines leading-[1.2em] font-medium tracking-[-0.03em]"
                data-scroll="true"
                data-split="lines"
                data-scroll-offset="20%"
              >
                {data.introSecondary}
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex h-lvh items-center justify-center overflow-hidden">
          <img
            src={data.fullBleed.src}
            alt={data.fullBleed.alt}
            data-scroll="true"
            data-scroll-speed="-0.5"
            loading="lazy"
            width={data.fullBleed.width}
            height={data.fullBleed.height}
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute right-4 bottom-4 text-sm tracking-[-0.01em] text-white">
            {data.fullBleed.credits}
          </div>
          <p
            className="reveal-lines absolute bottom-7 left-4 hidden text-lg leading-[1.05] font-medium tracking-[-0.02em] text-white md:block md:max-w-[38ch]"
            data-scroll="true"
            data-split="lines"
            data-split-mask="lines"
          >
            <span className="mb-6 block">[01]</span>
            {data.fullBleed.caption}
          </p>
        </div>

        <div className="container md:hidden">
          <p
            className="reveal-lines text-primary mt-4 mb-64 w-full text-lg leading-[1.05] font-medium tracking-[-0.02em]"
            data-scroll="true"
            data-split="lines"
            data-split-mask="lines"
          >
            {data.fullBleed.caption}
          </p>
        </div>

        <div className="container">
          <div className="grid-default pt-8 pb-24 md:pb-48">
            <div className="col-span-12 md:col-span-8 md:col-start-5">
              <p
                className="reveal-lines text-2xl leading-none font-medium tracking-[-0.05em] md:text-[3rem]"
                data-scroll="true"
                data-split="lines"
                data-scroll-offset="20%"
              >
                {data.quote1}
              </p>
            </div>
          </div>
          <div className="grid-default mb-4">
            <div className="col-span-12 md:col-span-4">
              <p
                className="reveal-lines leading-[1.2em] font-medium tracking-[-0.05em]"
                data-scroll="true"
                data-split="lines"
                data-scroll-offset="20%"
              >
                {data.body1}
              </p>
            </div>
          </div>
        </div>

        <section className="three-columns-images container">
          <ThreeColumnsImages images={data.triImages} className="" revealOnMobile />
        </section>

        {(data.quote2 || data.body2) && (
          <div className="container">
            <div className="grid-default pt-8 pb-24 md:pb-48">
              <div className="col-span-12 md:col-span-8 md:col-start-5">
                {data.quote2 && (
                  <p
                    className="reveal-lines mb-20 text-2xl leading-[1.1em] font-medium tracking-[-0.05em] md:text-[3rem]"
                    data-scroll="true"
                    data-split="lines"
                    data-scroll-offset="20%"
                  >
                    {data.quote2}
                  </p>
                )}
                {data.body2 && (
                  <p
                    className="reveal-lines text-2xl leading-[1.1em] font-medium tracking-[-0.04em] md:text-[2rem]"
                    data-scroll="true"
                    data-split="lines"
                    data-scroll-offset="20%"
                  >
                    {data.body2}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <StackDeck items={data.stack} />

        <section>
          <div className="container">
            <div className="grid-default pt-53 pb-6 md:py-6">
              <div className="col-span-12 flex flex-col justify-between md:col-span-6">
                <h2
                  className="reveal-lines mb-62 text-2xl leading-[1.1em] font-medium tracking-[-0.05em] md:mb-8 md:text-5xl"
                  data-scroll="true"
                  data-split="lines"
                  data-scroll-offset="20%"
                >
                  → {data.outro.location}
                </h2>
                <p
                  className="align-end reveal-lines text-xl leading-[1.2em] font-medium tracking-[-0.04em] md:text-2xl"
                  data-scroll="true"
                  data-split="lines"
                  data-scroll-offset="20%"
                >
                  {data.outro.quote}
                </p>
              </div>
              <div className="col-span-12 md:col-span-5 md:col-start-9">
                <div className="reveal-image relative" data-scroll="true" data-scroll-offset="40%">
                  <img
                    src={data.outro.src}
                    alt={data.outro.alt}
                    loading="lazy"
                    width={data.outro.width}
                    height={data.outro.height}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <ImageCredits text={data.outro.credits} offset="0%" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer enableColorTransition />
        <WorkNav currentUid={uid} />
      </main>
    </>
  )
}
