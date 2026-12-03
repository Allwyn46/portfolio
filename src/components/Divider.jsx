export function Divider({ reveal = true, scroll = true, className = '', ...rest }) {
  return (
    <div
      className={`divider ${reveal ? 'reveal-divider' : ''} ${className}`.trim()}
      data-scroll={scroll ? 'true' : undefined}
      data-scroll-offset={scroll ? '20%' : undefined}
      {...rest}
    />
  )
}
