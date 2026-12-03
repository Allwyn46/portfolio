import { useEffect, useRef } from 'react'

export function BlossomCarousel({ className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const updateOverflow = () => {
      el.setAttribute('data-overflow', String(el.scrollWidth > el.clientWidth))
    }
    updateOverflow()
    const ro = new ResizeObserver(updateOverflow)
    ro.observe(el)

    let isDown = false
    let startX = 0
    let startScroll = 0
    let moved = false

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return
      isDown = true
      moved = false
      startX = e.clientX
      startScroll = el.scrollLeft
      el.style.scrollBehavior = 'auto'
    }

    const onPointerMove = (e) => {
      if (!isDown) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) moved = true
      el.scrollLeft = startScroll - dx
    }

    const onPointerUp = () => {
      if (!isDown) return
      isDown = false
      el.style.scrollBehavior = ''
    }

    const onClickCapture = (e) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    el.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    el.addEventListener('click', onClickCapture, true)

    return () => {
      ro.disconnect()
      el.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('click', onClickCapture, true)
    }
  }, [])

  return (
    <div ref={ref} blossom-carousel="true" className={className}>
      {children}
    </div>
  )
}
