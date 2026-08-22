import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowDownIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { FiGithub, FiLinkedin, FiMail, FiTwitter, FiExternalLink } from 'react-icons/fi'
import { projectsApi } from '../../services/projects.api.js'
import { skillsApi } from '../../services/skills.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import { trackProjectClick } from '../../utils/analytics.js'

// Animation Components
import ScrollReveal from '../../components/animations/ScrollReveal.jsx'
import TiltCard from '../../components/animations/TiltCard.jsx'
import AnimatedButton from '../../components/animations/AnimatedButton.jsx'
import Hero3D from '../../components/animations/Hero3D.jsx'
import AnimatedBackground from '../../components/animations/AnimatedBackground.jsx'
import { TypeAnimation } from 'react-type-animation'
import CountUp from 'react-countup'
import Marquee from 'react-fast-marquee'

import ServicesSection from '../../components/public/ServicesSection.jsx'
import AwardsSection from '../../components/public/AwardsSection.jsx'
import EducationSection from '../../components/public/EducationSection.jsx'
import CtaBanner from '../../components/public/CtaBanner.jsx'

const iconMap = { github: FiGithub, linkedin: FiLinkedin, mail: FiMail, twitter: FiTwitter }

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" } })
}

export default function HomePage() {
  const { settings, socialLinks } = useSettings()
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])

  useEffect(() => {
    projectsApi.getAll({ limit: 3 }).then(r => setProjects(r.data || [])).catch(() => { })
    skillsApi.getAll().then(r => setSkills(r.data || [])).catch(() => { })
  }, [])

  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  return (
    <>
      <Helmet>
        <title>{`${settings.meta_title || settings.site_name || 'Portfolio'}`}</title>
        <meta name="description" content={settings.meta_description || ''} />
      </Helmet>

      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden bg-slate-950">

        {/* 3D and Particle Backgrounds injected into Hero */}
        <Hero3D />
        <AnimatedBackground />

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>

        <div className="container-custom relative z-10 py-20">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <span className="badge-green text-sm mb-6 inline-block shadow-[0_0_15px_rgba(16,185,129,0.3)]">✓ Available for opportunities</span>
          </motion.div>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6 font-display"
            dangerouslySetInnerHTML={{ __html: settings.hero_title || 'Hi, I\'m <span class="gradient-text">Your Name</span>' }}
          />

          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="text-xl md:text-3xl text-emerald-400 mb-8 mt-2 max-w-2xl font-light min-h-[3rem]"
          >
            <TypeAnimation
              sequence={[
                settings.hero_subtitle || 'Full Stack Developer',
                2000,
                'UI/UX Enthusiast',
                2000,
                'Creative Problem Solver',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p
            variants={fadeUp} initial="hidden" animate="show" custom={3}
            className="text-slate-400 mb-10 max-w-xl leading-relaxed whitespace-pre-wrap"
          >
            {settings.hero_description || 'I craft beautiful, fast, and scalable web applications. Passionate about clean code, great UX, and solving real problems.'}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="flex flex-wrap gap-5 mb-12">
            <Link to="/projects">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary flex items-center shadow-[0_4px_20px_rgba(59,130,246,0.3)]">
                View My Work <ArrowRightIcon className="w-4 h-4 ml-2" />
              </motion.div>
            </Link>
            <Link to="/contact">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary">
                Get In Touch
              </motion.div>
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={5} className="flex items-center gap-4">
            {socialLinks.map(link => {
              const Icon = iconMap[link.icon?.toLowerCase()] || FiExternalLink
              return (
                <motion.a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, translateY: -5, boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.5)' }}
                  className="w-12 h-12 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
          >
            <ArrowDownIcon className="w-6 h-6 text-slate-500" />
          </motion.div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-10 bg-slate-950 border-b border-slate-900 overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,0.5)] relative z-20">
        <Marquee gradient={true} gradientColor="#0f172a" gradientWidth={150} speed={40} className="w-full">
          {["REACT", "NODE.JS", "TAILWIND", "THREE.JS", "GSAP", "FRAMER MOTION", "TYPESCRIPT", "MONGODB", "POSTGRESQL", "AWS", "DOCKER", "NEXT.JS"].map((tech, i) => (
            <div key={i} className="mx-8 md:mx-16 text-3xl font-extrabold text-slate-800/80 font-display tracking-widest hover:text-slate-600 transition-colors cursor-default">
              {tech}
            </div>
          ))}
        </Marquee>
      </section>

      {/* Stats */}
      {settings.stats && (
        <section className="py-16 border-y border-slate-800/50 bg-slate-900/30 backdrop-blur-sm relative z-10 shadow-xl overflow-hidden">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {JSON.parse(settings.stats).map((stat, i) => (
                <ScrollReveal key={stat.label} delay={i * 0.1}>
                  <div className="text-center group overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1, color: '#60a5fa' }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="text-4xl font-bold text-white mb-2 font-display tracking-tight flex items-center justify-center gap-1"
                    >
                      <CountUp end={parseInt(stat.value) || 0} duration={2.5} enableScrollSpy scrollSpyOnce />
                      <span className="text-emerald-400">{isNaN(parseInt(stat.value)) ? stat.value.replace(/[0-9]/g, '') : '+'}</span>
                    </motion.div>
                    <div className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors font-medium uppercase tracking-widest">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="py-32 bg-slate-900/30 border-y border-slate-800/50">
          <div className="container-custom">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <h2 className="section-title">Featured Projects</h2>
                  <div className="h-1 w-20 bg-emerald-500 rounded-full mb-4"></div>
                  <p className="section-subtitle mb-0">A selection of my recent work</p>
                </div>
                <Link to="/projects">
                  <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-medium">
                    View full portoflio <ArrowRightIcon className="w-5 h-5" />
                  </motion.div>
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {projects.map((project, i) => {
                  const rawImg = project.thumbnail || project.cover_image
                  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
                  const cleanBase = apiBase.endsWith('/') ? apiBase.slice(0, -1) : apiBase
                  const imgUrl = !rawImg ? null : (rawImg.startsWith('http') ? rawImg : `${cleanBase}${rawImg.startsWith('/') ? rawImg : `/${rawImg}`}`)
                  return (
                    <ScrollReveal key={project.id} delay={i * 0.15}>
                      <Link to="/projects">
                        <TiltCard onClick={() => trackProjectClick(project.id, 'view')}>
                          <div className="card h-full border-white/5 bg-slate-900/80 hover:bg-slate-800/90 overflow-hidden shadow-2xl group flex flex-col backdrop-blur-md cursor-pointer transition-all border hover:border-blue-500/40 rounded-2xl">
                            {imgUrl && (
                              <div className="w-full relative h-[220px] overflow-hidden bg-slate-800">
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent z-10" />
                                <motion.img
                                  whileHover={{ scale: 1.08 }}
                                  transition={{ duration: 0.5 }}
                                  src={imgUrl}
                                  alt={project.title}
                                  className="w-full h-full object-cover relative z-0"
                                />
                                {project.role && (
                                  <div className="absolute top-4 left-4 z-20">
                                    <span className="bg-slate-900/80 backdrop-blur-md text-blue-400 border border-blue-500/30 text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg">
                                      {project.role}
                                    </span>
                                  </div>
                                )}
                              </div>
                            )}
                            <div className="p-6 flex-1 flex flex-col">
                              <h3 className="text-white font-bold text-xl mb-3 tracking-tight group-hover:text-blue-400 transition-colors font-display">{project.title}</h3>
                              <p className="text-slate-300 text-sm mb-6 line-clamp-3 leading-relaxed flex-1 font-normal">{project.description || project.brief}</p>
                              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/80 text-xs font-semibold text-blue-400">
                                <span>Explore Project Details →</span>
                              </div>
                            </div>
                          </div>
                        </TiltCard>
                      </Link>
                    </ScrollReveal>
                  )
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* Services Showcase */}
      <ServicesSection />

      {/* Hackathon & Awards Spotlight */}
      <AwardsSection />

      {/* Education & Certifications */}
      <EducationSection />

      {/* Interactive CTA Banner */}
      <CtaBanner />
    </>
  )
}
