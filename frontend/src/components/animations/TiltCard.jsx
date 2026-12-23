import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react'

const SPRING = { stiffness: 300, damping: 30 }

/**
 * 3D tilt-on-hover card (replaces react-tilt).
 * `options.max` is the maximum tilt in degrees, `options.scale` the hover scale.
 */
export default function TiltCard({ children, options = {}, onClick }) {
  const { max = 15, scale = 1.02, perspective = 1000 } = options
  const reduceMotion = useReducedMotion()

  // Pointer position within the card, normalised to -0.5 … 0.5.
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), SPRING)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), SPRING)

  const handleMove = (event) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left) / rect.width - 0.5)
    y.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="h-full w-full" style={{ perspective }}>
      <motion.div
        className="h-full w-full cursor-pointer"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ scale: reduceMotion ? 1 : scale, boxShadow: '0px 20px 40px rgba(0,0,0,0.4)' }}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        onClick={onClick}
      >
        {children}
      </motion.div>
    </div>
  )
}
