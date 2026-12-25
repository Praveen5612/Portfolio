import { Particles, ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useReducedMotion } from 'motion/react'

// Must be the same function for the app's lifetime (tsParticles v4 requirement).
const loadEngine = (engine) => loadSlim(engine)

const OPTIONS = {
  // Stay inside the hero section instead of covering the whole page.
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 60,
  resize: { enable: true },
  interactivity: {
    // The canvas ignores pointer events (pointer-events-none), so listen on the window.
    detectsOn: 'window',
    events: {
      onClick: { enable: true, mode: 'push' },
      onHover: { enable: true, mode: 'repulse' },
    },
    modes: {
      push: { quantity: 4 },
      repulse: { distance: 100, duration: 0.4 },
    },
  },
  particles: {
    color: { value: '#C6F432' },
    links: { color: '#C6F432', distance: 150, enable: true, opacity: 0.2, width: 1 },
    collisions: { enable: true },
    move: {
      direction: 'none',
      enable: true,
      outModes: { default: 'bounce' },
      random: false,
      speed: 1,
      straight: false,
    },
    number: { density: { enable: true, width: 800, height: 800 }, value: 60 },
    opacity: { value: 0.3 },
    shape: { type: 'circle' },
    size: { value: { min: 1, max: 3 } },
  },
  detectRetina: true,
}

export default function AnimatedBackground() {
  if (useReducedMotion()) return null

  return (
    <ParticlesProvider init={loadEngine}>
      <Particles id="tsparticles" options={OPTIONS} className="absolute inset-0 z-0 pointer-events-none" />
    </ParticlesProvider>
  )
}
