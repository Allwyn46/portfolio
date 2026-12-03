import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsapConfig'
import { useLang, getAlternateHref } from '../hooks/useLang'
import { getLenisInstance } from '../hooks/useLenisScroll'
import { translations } from '../data/translations'
import { HelloHelloLogo } from './HelloHelloLogo'

const linkHoverDotClassName =
  "before:content-[''] before:block before:size-[0.625em] before:shrink-0 before:rounded-full before:scale-0 before:bg-transparent before:transition-[background-color_0.3s_ease-in-out,transform_0.3s_var(--ease-magic)] hover:before:scale-100 hover:before:bg-current [&>span]:inline-block [&>span]:-translate-x-[1.125em] [&>span]:transition-transform [&>span]:duration-300 [&>span]:ease-[var(--ease-magic)] hover:[&>span]:translate-x-0"

const linkHoverDotStaticClassName =
  "before:content-[''] before:block before:size-[0.625em] before:shrink-0 before:rounded-full before:scale-0 before:bg-transparent before:transition-[background-color_0.3s_ease-in-out,transform_0.3s_var(--ease-magic)] hover:before:scale-100 hover:before:bg-current"

function MobileMenu({ isOpen, onClose, navItems, t, altHref }) {
  const menuRef = useRef(null)
  const tlRef = useRef(null)
  const items = navItems.filter((item) => !item.active)

  useEffect(() => {
    const lenis = getLenisInstance()
    if (isOpen) {
      lenis?.stop()
    } else {
      lenis?.start()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  useGSAP(
    () => {
      tlRef.current?.kill()
      if (isOpen) {
        tlRef.current = gsap
          .timeline({ overwrite: true })
          .set(menuRef.current, { autoAlpha: 1 })
          .fromTo(
            menuRef.current,
            { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' },
            { clipPath: 'polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)', duration: 1, ease: 'power3.inOut' }
          )
          .fromTo(
            'nav li > *',
            { y: 80, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1, stagger: 0.15, ease: 'power3.out' },
            '<40%'
          )
          .fromTo(
            '.menu-footer',
            { autoAlpha: 0, y: 40 },
            { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.inOut' },
            '<40%'
          )
      } else {
        tlRef.current = gsap
          .timeline({ overwrite: true })
          .fromTo(
            'nav li > *',
            { y: 0, autoAlpha: 1 },
            { y: -80, autoAlpha: 0, duration: 0.2, stagger: { each: 0.05 }, ease: 'power2.inOut' }
          )
          .fromTo(
            '.menu-footer',
            { autoAlpha: 1, y: 0 },
            { autoAlpha: 0, y: 80, duration: 0.2, ease: 'power2.inOut' },
            '<'
          )
          .fromTo(
            menuRef.current,
            { clipPath: 'polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)' },
            { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', duration: 0.4, ease: 'power2.out' },
            '<80%'
          )
          .set(menuRef.current, { autoAlpha: 0 })
      }
    },
    { scope: menuRef, dependencies: [isOpen] }
  )

  return (
    <div
      ref={menuRef}
      inert={!isOpen || undefined}
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.openMenu}
      className="pointer-events-auto invisible fixed top-0 bottom-6 left-0 z-10 h-dvh w-full bg-black p-4 text-center md:hidden"
    >
      <span className="bg-off-white block h-px w-full" />
      <div className="flex h-full flex-col justify-between">
        <div className="text-off-white flex items-center justify-between pt-3 text-lg font-medium">
          <button type="button" onClick={onClose} className="cursor-pointer">
            {t.nav.closeMenu}
          </button>
          <Link to={altHref} onClick={onClose} className="text-trim" lang={t.nav.altLang}>
            {t.nav.altLabel}
          </Link>
        </div>
        <nav aria-label="Mobile navigation">
          <ul className="text-off-white flex flex-col justify-start text-left text-6xl font-normal">
            {items.map((item) => (
              <li key={item.label} className="overflow-hidden">
                <Link
                  to={item.href}
                  onClick={onClose}
                  className="text-trim border-off-white block border-t pt-4 pb-5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-footer text-off-white flex flex-col gap-4 text-left text-lg font-normal">
          <p>{t.footer.copyrightPrefix} ©2026</p>
          <div className="flex items-center justify-between gap-2">
            <a href="https://www.hellohello.is" target="_blank" rel="noreferrer noopener">
              <HelloHelloLogo className="mb-2" />
              <span className="sr-only">++hellohello</span>
            </a>
            <a
              target="_blank"
              rel="noreferrer noopener"
              href="https://www.hellohello.is/privacy-policy"
            >
              {t.footer.privacy}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Navbar({ className = '', ...rest }) {
  const { pathname } = useLocation()
  const lang = useLang()
  const t = translations[lang]
  const [isOpen, setIsOpen] = useState(false)

  const prefix = lang === 'en' ? '/en' : ''
  const normalized = lang === 'en' ? pathname.replace(/^\/en(?=\/|$)/, '') || '/' : pathname
  const isHome = normalized === '/'
  const isProject = !isHome

  const navItems = [
    { label: t.nav.home, href: `${prefix}/`, active: isHome },
    { label: t.nav.work, href: `${prefix}/#obras`, active: isProject },
    { label: t.nav.life, href: `${prefix}/#vida`, active: false },
    { label: t.nav.career, href: `${prefix}/#carrera`, active: false },
  ]

  const altHref = getAlternateHref(pathname, lang)

  return (
    <>
      <div>
        <nav className={`flex items-center justify-between font-medium ${className}`.trim()} {...rest}>
          <button
            type="button"
            className="cursor-pointer md:hidden"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
          >
            {t.nav.openMenu}
          </button>
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              aria-current={item.active ? 'true' : undefined}
              className={`text-trim ${
                item.active
                  ? 'hidden md:block'
                  : `hidden items-center gap-[0.5em] md:inline-flex ${linkHoverDotClassName}`
              }`}
            >
              <span>{item.label}</span>
            </Link>
          ))}
          <Link
            to={altHref}
            lang={t.nav.altLang}
            className={`text-trim inline-flex items-center gap-[0.5em] ${linkHoverDotStaticClassName}`}
          >
            <span>{t.nav.altLabel}</span>
          </Link>
        </nav>
      </div>
      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        navItems={navItems}
        t={t}
        altHref={altHref}
      />
    </>
  )
}
