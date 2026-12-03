import { useEffect } from 'react'

export function SeoMeta({ lang, title, description, ogImage }) {
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title

    const setMeta = (attr, key, value) => {
      if (!value) return
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value)
    }

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'es_ES')
    setMeta('property', 'og:locale:alternate', lang === 'en' ? 'es_ES' : 'en_US')
    setMeta('property', 'og:image', ogImage)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', ogImage)
  }, [lang, title, description, ogImage])

  return null
}
