import { useLang } from '../hooks/useLang'
import { translations } from '../data/translations'
import { SeoMeta } from '../components/SeoMeta'
import { Hero } from '../components/Hero'
import { Divider } from '../components/Divider'
import { ThreeColumnsImages } from '../components/ThreeColumnsImages'
import { ImageCredits } from '../components/ImageCredits'
import { Timeline } from '../components/Timeline'
import { VimeoEmbed } from '../components/VimeoEmbed'
import { Footer } from '../components/Footer'

export function HomePage() {
  const lang = useLang()
  const t = translations[lang]

  return (
    <>
      <SeoMeta
        lang={lang}
        title={t.seo.title}
        description={t.seo.description}
        ogImage={t.seo.ogImage}
      />
      <main>
        <div className="is-home text-off-white bg-black">
          <Hero t={t} />

          <div className="relative -mt-[100lvh] bg-black">
            <section className="px-global pt-6">
              <Divider />
              <p
                className="reveal-lines mt-8 text-[1.75rem] leading-[100%] tracking-[-0.04em] md:text-5xl"
                data-split="lines"
                data-split-mask="lines"
                data-scroll="true"
                data-scroll-offset="20%"
              >
                {t.intro.lead}
              </p>
            </section>

            <section className="px-global gap-5 pt-45">
              <div className="grid-default">
                <div className="col-span-12 md:col-span-4 md:col-start-9">
                  <p
                    className="reveal-lines text-lg leading-[1.1] tracking-[-0.01em]"
                    data-scroll="true"
                    data-split="lines"
                    data-split-mask="lines"
                    data-scroll-offset="20%"
                  >
                    {t.intro.side}
                  </p>
                </div>
              </div>
              <ThreeColumnsImages images={t.intro.images} className="mt-5" />
              <Divider className="mt-6" />
            </section>

            <section id="work" className="px-global">
              <Timeline title={t.obras.title} comingSoonLabel={t.obras.comingSoon} />
              <Divider />
            </section>

            <section className="px-global pt-6 pb-40 md:pb-72" id="vida">
              <h2
                className="reveal-words mb-28 text-5xl leading-none tracking-[-0.05em] md:mb-43 md:text-[7rem]"
                data-split="words"
                data-split-mask="words"
                data-scroll="true"
                data-scroll-offset="30%"
              >
                → {t.vida.headingLine1}
                <br />
                {t.vida.headingLine2}
              </h2>
              <div className="grid-default">
                <div className="order-1 col-span-12 md:order-0 md:col-span-5 md:col-start-1 md:row-start-1">
                  <div
                    data-scroll="true"
                    data-scroll-offset="30%"
                    data-scroll-repeat="true"
                    className="inview:opacity-100 opacity-0 transition-opacity duration-600"
                  >
                    {t.vida.label}
                  </div>
                </div>
                <div className="order-2 col-span-12 flex flex-col gap-6 md:order-0 md:contents md:gap-10">
                  <div className="md:col-span-7 md:col-start-6 md:row-start-1">
                    <p
                      className="reveal-lines text-3xl leading-none tracking-[-0.04em] md:text-5xl"
                      data-scroll="true"
                      data-split="lines"
                      data-split-mask="lines"
                      data-scroll-offset="20%"
                    >
                      {t.vida.lead}
                    </p>
                  </div>
                  <div
                    className="reveal-image relative md:col-span-7 md:col-start-6 md:row-start-2"
                    data-scroll="true"
                    data-scroll-offset="40%"
                  >
                    <img
                      src={t.vida.studioImage.src}
                      alt={t.vida.studioImage.alt}
                      loading="lazy"
                      width={t.vida.studioImage.width}
                      height={t.vida.studioImage.height}
                      decoding="async"
                    />
                    <div
                      className="inview:opacity-100 absolute right-2 bottom-2 text-sm opacity-0 transition-opacity duration-300"
                      data-scroll="true"
                      data-scroll-offset="20%"
                    >
                      <p>{t.vida.studioImage.credits}</p>
                    </div>
                  </div>
                </div>
                <div className="order-3 col-span-10 mt-36 md:order-0 md:col-span-4 md:col-start-1 md:row-start-2 md:self-end">
                  <p
                    className="reveal-lines text-[1.0625rem] leading-[1.15]"
                    data-scroll="true"
                    data-split="lines"
                    data-split-mask="lines"
                    data-scroll-offset="20%"
                  >
                    {t.vida.unesco}
                  </p>
                </div>
              </div>
            </section>

            <section className="px-global" id="carrera">
              <Divider className="mb-6" />
              <h2
                data-scroll="true"
                data-split="words"
                data-split-mask="words"
                data-scroll-offset="40%"
                className="reveal-words mb-32 text-5xl leading-none tracking-[-0.035em] md:mb-56 md:text-[7rem] md:leading-[0.85]"
              >
                {t.carrera.heading}
              </h2>
              <div className="grid-default mb-6">
                <div className="col-span-10 mb-10 md:col-span-3 md:col-start-10">
                  <p
                    className="reveal-lines text-[1.0625rem] leading-[1.05] tracking-[-0.02em]"
                    data-split="lines"
                    data-split-mask="lines"
                    data-scroll="true"
                    data-scroll-offset="20%"
                  >
                    {t.carrera.side}
                  </p>
                </div>
                <div className="col-span-12 mb-40 md:mb-74">
                  <p
                    className="reveal-lines text-3xl leading-[100%] tracking-[-0.04em] md:text-5xl"
                    data-split="lines"
                    data-split-mask="lines"
                    data-scroll="true"
                    data-scroll-offset="20%"
                  >
                    {t.carrera.quote}
                  </p>
                </div>
                <div className="col-span-12 md:col-span-5">
                  <div
                    data-scroll="true"
                    data-scroll-offset="30%"
                    data-scroll-repeat="true"
                    className="inview:opacity-100 opacity-0 transition-opacity duration-600"
                  >
                    {t.carrera.videoLabel}
                  </div>
                </div>
                <VimeoEmbed
                  vimeoId={t.carrera.vimeoId}
                  coverImage={t.carrera.videoCover}
                  previewVideoUrl={t.carrera.previewVideoUrl}
                  className="reveal-image group relative col-span-12 overflow-clip md:col-span-7"
                  data-scroll="true"
                  data-scroll-offset="40%"
                />
              </div>
              <Divider className="mb-6" />
            </section>

            <section className="px-global pt-6">
              <div className="grid-default">
                <div className="col-span-12 md:col-span-6">
                  <p
                    className="reveal-lines mb-5 text-2xl leading-none tracking-[-0.01em] md:mb-0 md:text-3xl"
                    data-scroll="true"
                    data-scroll-offset="20%"
                    data-split="lines"
                    data-split-mask="lines"
                  >
                    {t.carrera.closingLead}
                  </p>
                </div>
                <div className="col-span-10 md:col-span-3 md:col-start-10">
                  <p
                    className="reveal-lines text-[1.0625rem] leading-[1.05] tracking-[-0.02em]"
                    data-scroll="true"
                    data-scroll-offset="20%"
                    data-split="lines"
                    data-split-mask="lines"
                  >
                    {t.carrera.closingSide}
                  </p>
                </div>
                <div className="col-span-8 col-start-5 mt-36 mb-6 md:col-span-3 md:col-start-10 md:mt-42">
                  <div className="reveal-image" data-scroll="true" data-scroll-offset="40%">
                    <img
                      src={t.carrera.bwPortrait.src}
                      alt={t.carrera.bwPortrait.alt}
                      loading="lazy"
                      width={t.carrera.bwPortrait.width}
                      height={t.carrera.bwPortrait.height}
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="px-global pb-6">
              <div className="relative overflow-hidden">
                <img
                  src={t.carrera.bwWide.src}
                  alt={t.carrera.bwWide.alt}
                  data-scroll="true"
                  data-scroll-speed="-0.25"
                  data-scroll-offset="20%"
                  loading="lazy"
                  width={t.carrera.bwWide.width}
                  height={t.carrera.bwWide.height}
                  decoding="async"
                  className="scale-120"
                />
                <ImageCredits text={t.carrera.bwWide.credits} offset="0%" />
              </div>
            </section>
          </div>

          <Footer enableColorTransition={false} />
        </div>
      </main>
    </>
  )
}
