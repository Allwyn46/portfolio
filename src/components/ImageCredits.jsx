export function ImageCredits({ text, className = '', offset = '5%', ...rest }) {
  if (!text) return null
  return (
    <div
      className={`inview:opacity-100 text-off-white/80 absolute right-2 bottom-2 rounded-md font-medium opacity-0 drop-shadow-2xl drop-shadow-black transition-opacity duration-300 md:right-4 md:bottom-4 ${className}`.trim()}
      data-scroll="true"
      data-scroll-offset={offset}
      {...rest}
    >
      <span className="text-sm">{text}</span>
    </div>
  )
}
