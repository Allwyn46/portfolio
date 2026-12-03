import { useLocation } from 'react-router-dom'

export function useLang() {
  const { pathname } = useLocation()
  return pathname.startsWith('/en') ? 'en' : 'es'
}

export function getAlternateHref(pathname, lang) {
  if (lang === 'en') {
    const stripped = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
    return stripped
  }
  return pathname === '/' ? '/en' : `/en${pathname}`
}
