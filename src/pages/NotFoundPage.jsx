import { Link } from 'react-router-dom'
import { useLang } from '../hooks/useLang'
import { translations } from '../data/translations'
import { SeoMeta } from '../components/SeoMeta'
import { ProjectHeader } from '../components/ProjectHeader'

export function NotFoundPage() {
  const lang = useLang()
  const t = translations[lang]
  const homeHref = lang === 'es' ? '/es' : '/'

  return (
    <>
      <SeoMeta
        lang={lang}
        title={t.notFound.title}
        description={t.notFound.description}
        ogImage={t.seo.ogImage}
      />
      <ProjectHeader dark />
      <main className="px-global flex min-h-screen flex-col items-start justify-center gap-6">
        <h1 className="text-5xl leading-none font-medium tracking-[-0.04em] md:text-7xl">
          {t.notFound.title}
        </h1>
        <p className="text-lg leading-[1.2] tracking-[-0.01em]">{t.notFound.description}</p>
        <Link to={homeHref} className="text-lg font-medium underline underline-offset-4">
          {t.notFound.home}
        </Link>
      </main>
    </>
  )
}
