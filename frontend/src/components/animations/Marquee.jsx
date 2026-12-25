/**
 * Infinite horizontal scroller with faded edges (replaces react-fast-marquee).
 * The children are rendered twice and the track slides by exactly one copy, so the loop is seamless.
 * `speed` is in pixels per second; the animation pauses for users who prefer reduced motion.
 */
export default function Marquee({ children, speed = 40, fadeColor = '#0B0B0C', fadeWidth = 150, className = '' }) {
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div
        className="marquee-track flex w-max shrink-0"
        style={{ '--marquee-duration': `${Math.max(10, 4000 / speed)}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0" style={{ width: fadeWidth, background: `linear-gradient(to right, ${fadeColor}, transparent)` }} />
      <div className="pointer-events-none absolute inset-y-0 right-0" style={{ width: fadeWidth, background: `linear-gradient(to left, ${fadeColor}, transparent)` }} />
    </div>
  )
}
