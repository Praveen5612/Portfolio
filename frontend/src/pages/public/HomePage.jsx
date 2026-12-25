import { usePublicData } from '../../hooks/usePublicData.js'
import snapshot from '../../data/snapshot.json'
import { safeHtml } from '../../utils/sanitize.js'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowDownIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { FiGithub, FiLinkedin, FiMail, FiTwitter, FiExternalLink } from 'react-icons/fi'
import { projectsApi } from '../../services/projects.api.js'
import { skillsApi } from '../../services/skills.api.js'
import { experienceApi } from '../../services/experience.api.js'
import { resumeApi } from '../../services/resume.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import { trackProjectClick } from '../../utils/analytics.js'

// Animation Components
import ScrollReveal from '../../components/animations/ScrollReveal.jsx'
import TiltCard from '../../components/animations/TiltCard.jsx'
import Hero3D from '../../components/animations/Hero3D.jsx'
import AnimatedBackground from '../../components/animations/AnimatedBackground.jsx'
import { TypeAnimation } from 'react-type-animation'

import CtaBanner from '../../components/public/CtaBanner.jsx'
import { fileUrl } from '../../utils/fileUrl.js'

const iconMap = { github: FiGithub, linkedin: FiLinkedin, mail: FiMail, twitter: FiTwitter }

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" } })
}

export default function HomePage() {
  const { settings, socialLinks } = useSettings()
  const [projects] = usePublicData('projects:home', () => projectsApi.getAll({ limit: 3 }), snapshot.projects.slice(0, 3))
  const [skills] = usePublicData('skills', () => skillsApi.getAll(), snapshot.skills)
  const [experience] = usePublicData('experience', () => experienceApi.getAll(), snapshot.experience)
  const [achievements] = usePublicData('achievements', () => resumeApi.getAchievements(), snapshot.achievements)
  const topAchievement = achievements[0]
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'Present'

  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  return (
    <>
      <title>{settings.meta_title || settings.site_name}</title>
      <meta name="description" content={settings.meta_description || ''} />

      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden bg-ink-950">

        {/* 3D and Particle Backgrounds injected into Hero */}
        <Hero3D />
        <AnimatedBackground />

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>

        <div className="container-custom relative z-10 py-20">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="flex flex-wrap gap-3 mb-6">
            <span className="badge-green text-sm shadow-[0_0_15px_rgba(198,244,50,0.3)]">✓ Available for opportunities</span>
            {topAchievement && <span className="badge-blue text-sm">🏆 {topAchievement.title}</span>}
          </motion.div>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6 font-display"
            dangerouslySetInnerHTML={safeHtml(settings.hero_title)}
          />

          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="text-xl md:text-3xl text-brand-400 mb-8 mt-2 max-w-2xl font-light min-h-12"
          >
            <TypeAnimation
              sequence={[
                settings.hero_subtitle,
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
            className="text-ink-400 mb-10 max-w-xl leading-relaxed whitespace-pre-wrap"
          >
            {settings.hero_description}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="flex flex-wrap gap-5 mb-12">
            <Link to="/projects">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary flex items-center shadow-[0_4px_20px_rgba(198,244,50,0.3)]">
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
                  whileHover={{ scale: 1.1, translateY: -5, boxShadow: '0 10px 25px -5px rgba(198, 244, 50, 0.5)' }}
                  className="w-12 h-12 rounded-xl bg-ink-800/80 backdrop-blur-xs border border-ink-700 flex items-center justify-center text-ink-400 hover:text-white hover:border-brand-500/50 transition-colors"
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
            <ArrowDownIcon className="w-6 h-6 text-ink-500" />
          </motion.div>
        </div>
      </section>

      {/* Experience (short; the full timeline is on About) */}
      {experience.length > 0 && (
        <section className="py-24">
          <div className="container-custom">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                  <h2 className="section-title">Experience</h2>
                  <div className="h-1 w-20 bg-brand-500 rounded-full" />
                </div>
                <Link to="/about" className="flex items-center gap-2 text-ink-300 hover:text-brand-400 transition-colors font-medium">
                  Full experience <ArrowRightIcon className="w-5 h-5" />
                </Link>
              </div>
            </ScrollReveal>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                <ScrollReveal key={exp.id} delay={i * 0.1}>
                  <div className="card p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 hover:border-brand-500/40 transition-colors">
                    <div className="md:w-56 shrink-0">
                      <p className="text-ink-500 text-sm font-mono">
                        {formatDate(exp.start_date)} — {exp.is_current ? 'Present' : formatDate(exp.end_date)}
                      </p>
                      {exp.is_current ? <span className="badge-green mt-2">Current</span> : null}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold text-lg">{exp.position} <span className="text-brand-400">· {exp.company}</span></h3>
                      {exp.description && <p className="text-ink-400 text-sm mt-1">{exp.description}</p>}
                    </div>
                    {exp.tech_stack?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 md:w-72 md:justify-end">
                        {exp.tech_stack.slice(0, 5).map(t => <span key={t} className="tech-tag text-xs">{t}</span>)}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="py-24 bg-ink-900/30 border-y border-ink-800/50">
          <div className="container-custom">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <h2 className="section-title">Featured Projects</h2>
                  <div className="h-1 w-20 bg-brand-500 rounded-full mb-4"></div>
                  <p className="section-subtitle mb-0">A selection of my recent work</p>
                </div>
                <Link to="/projects">
                  <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 text-ink-300 hover:text-brand-400 transition-colors font-medium">
                    View full portfolio <ArrowRightIcon className="w-5 h-5" />
                  </motion.div>
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {projects.map((project, i) => {
                  const rawImg = project.thumbnail || project.cover_image
                  const imgUrl = fileUrl(rawImg)
                  return (
                    <ScrollReveal key={project.id} delay={i * 0.15}>
                      <Link to="/projects">
                        <TiltCard onClick={() => trackProjectClick(project.id, 'view')}>
                          <div className="card h-full border-white/5 bg-ink-900/80 hover:bg-ink-800/90 overflow-hidden shadow-2xl group flex flex-col backdrop-blur-md cursor-pointer transition-all border hover:border-brand-500/40 rounded-2xl">
                            {imgUrl && (
                              <div className="w-full relative h-[220px] overflow-hidden bg-ink-800">
                                <div className="absolute inset-0 bg-linear-to-t from-ink-950/90 via-ink-950/20 to-transparent z-10" />
                                <motion.img
                                  whileHover={{ scale: 1.08 }}
                                  transition={{ duration: 0.5 }}
                                  src={imgUrl}
                                  alt={project.title}
                                  className="w-full h-full object-cover relative z-0"
                                />
                                {project.role && (
                                  <div className="absolute top-4 left-4 z-20">
                                    <span className="bg-ink-900/80 backdrop-blur-md text-brand-400 border border-brand-500/30 text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg">
                                      {project.role}
                                    </span>
                                  </div>
                                )}
                              </div>
                            )}
                            <div className="p-6 flex-1 flex flex-col">
                              <h3 className="text-white font-bold text-xl mb-3 tracking-tight group-hover:text-brand-400 transition-colors font-display">{project.title}</h3>
                              <p className="text-ink-300 text-sm mb-6 line-clamp-3 leading-relaxed flex-1 font-normal">{project.description || project.brief}</p>
                              <div className="flex items-center justify-between mt-auto pt-4 border-t border-ink-800/80 text-xs font-semibold text-brand-400">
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

      {/* Skills */}
      {Object.keys(grouped).length > 0 && (
        <section className="py-24">
          <div className="container-custom">
            <ScrollReveal>
              <h2 className="section-title">Skills</h2>
              <div className="h-1 w-20 bg-brand-500 rounded-full mb-12" />
            </ScrollReveal>
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(grouped).map(([category, items], i) => (
                <ScrollReveal key={category} delay={i * 0.1}>
                  <div className="card p-6 h-full">
                    <h3 className="text-brand-400 text-xs font-bold uppercase tracking-widest mb-4">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map(skill => <span key={skill.id} className="tech-tag">{skill.name}</span>)}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive CTA Banner */}
      <CtaBanner />
    </>
  )
}
