import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/** Counts from 0 to `end` the first time it scrolls into view (replaces react-countup). */
export default function CountUp({ end, duration = 2.5 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduceMotion) {
      ref.current.textContent = end.toLocaleString()
      return
    }
    const controls = animate(0, end, {
      duration,
      ease: 'easeOut',
      onUpdate: (value) => {
        if (ref.current) ref.current.textContent = Math.round(value).toLocaleString()
      },
    })
    return () => controls.stop()
  }, [inView, end, duration, reduceMotion])

  return <span ref={ref}>0</span>
}
