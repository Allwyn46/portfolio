import { useLocation } from 'react-router-dom'

export function useLang() {
  const { pathname } = useLocation()
  return /^\/es(?=\/|$)/.test(pathname) ? 'es' : 'en'
}

export function getAlternateHref(pathname, lang) {
  if (lang === 'es') {
    return pathname.replace(/^\/es(?=\/|$)/, '') || '/'
  }
  const normalized = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  return normalized === '/' ? '/es' : `/es${normalized}`
}
