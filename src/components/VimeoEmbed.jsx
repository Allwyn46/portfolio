import { useEffect, useRef, useState } from 'react'

export function VimeoEmbed({ vimeoId, coverImage, previewVideoUrl, className = '', ...rest }) {
  const [playing, setPlaying] = useState(false)
  const [nearViewport, setNearViewport] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || nearViewport) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true)
          io.disconnect()
        }
      },
      { root: null, rootMargin: '100% 0px', threshold: 0 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [nearViewport])

  const startPlayback = () => setPlaying(true)

  return (
    <div
      ref={containerRef}
      className={`${className} ${playing ? '' : 'cursor-pointer'}`.trim()}
      onClick={playing ? undefined : startPlayback}
      {...rest}
    >
      <img
        src={coverImage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1627}
        height={1184}
        decoding="async"
        className="invisible"
      />
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          playing ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <img
          src={coverImage}
          alt="Dieste: La conciencia de la forma"
          loading="lazy"
          width={1627}
          height={1184}
          decoding="async"
          className="h-full w-full object-cover"
        />
        {nearViewport && previewVideoUrl && (
          <video
            src={previewVideoUrl}
            playsInline
            muted
            controls={false}
            autoPlay
            loop
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover saturate-80 transition-all duration-1000 group-hover:saturate-100"
          />
        )}
        <div className="absolute inset-0 bg-black/50 transition-opacity duration-1000 group-hover:opacity-0" />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            startPlayback()
          }}
          className="ease-magic absolute inset-0 flex cursor-pointer items-center justify-center p-10 transition-transform duration-300 hover:scale-140"
          aria-label="Play video"
        >
          <svg width="84" height="101" viewBox="0 0 84 101" fill="currentColor" className="w-10 md:w-21">
            <path d="M3.21454e-06 101L84 50.5L7.62939e-06 -3.67176e-06L3.21454e-06 101Z" />
          </svg>
        </button>
      </div>
      {playing && (
        <iframe
          title="Dieste: La conciencia de la forma"
          src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="animate-fade-in absolute inset-0 h-full w-full"
        />
      )}
    </div>
  )
}
