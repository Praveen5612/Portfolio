import { usePublicData } from '../../hooks/usePublicData.js'
import snapshot from '../../data/snapshot.json'
import { safeHtml } from '../../utils/sanitize.js'
import { motion } from 'motion/react'
import { experienceApi } from '../../services/experience.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import ScrollReveal from '../../components/animations/ScrollReveal.jsx'
import TiltCard from '../../components/animations/TiltCard.jsx'

import CountUp from '../../components/animations/CountUp.jsx'
import ServicesSection from '../../components/public/ServicesSection.jsx'

export default function AboutPage() {
  const { settings } = useSettings()
  const [experience] = usePublicData('experience', () => experienceApi.getAll(), snapshot.experience)
  const stats = (() => { try { return JSON.parse(settings.stats || '[]') } catch { return [] } })()

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'Present'

  return (
    <>
      <title>{`About | ${settings.site_name}`}</title>

      <section className="py-32 relative overflow-hidden bg-ink-950">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container-custom relative z-10">
          {/* Header */}
          <ScrollReveal>
            <div className="mb-16">
              <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-8">About Me</h1>
              <div className="h-1 w-24 bg-linear-to-r from-brand-500 to-brand-500 rounded-full mb-10"></div>
              <div
                className="text-ink-300 text-lg md:text-xl leading-relaxed max-w-4xl font-light prose prose-invert whitespace-pre-wrap"
                dangerouslySetInnerHTML={safeHtml(settings.about_long || settings.about_text)}
              />
            </div>
          </ScrollReveal>

          {/* Stats */}
          {stats.length > 0 && (
            <ScrollReveal>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-24 py-8 border-y border-ink-800/60">
                {stats.map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-white font-display flex items-center justify-center gap-0.5">
                      <CountUp end={parseInt(stat.value) || 0} duration={2} />
                      <span className="text-brand-400">{String(stat.value).replace(/[0-9]/g, '')}</span>
                    </div>
                    <div className="text-xs text-ink-500 uppercase tracking-widest mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* Experience Timeline */}
          {experience.length > 0 && (
            <div>
              <ScrollReveal>
                <h2 className="text-3xl font-bold font-display text-white mb-12">Work Experience</h2>
              </ScrollReveal>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-ink-700" />
                <div className="space-y-8">
                  {experience.map((exp, i) => (
                    <ScrollReveal key={exp.id} delay={i * 0.1}>
                      <div className="relative pl-12">
                        <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-brand-500 border-2 border-ink-900 ring-4 ring-brand-500/20 shadow-[0_0_15px_rgba(198,244,50,0.5)]" />
                        <TiltCard>
                          <div className="card p-8 border-ink-800/80 bg-ink-900/60 backdrop-blur-xl hover:bg-ink-800/80 transition-all shadow-2xl border border-white/5">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-white font-semibold text-lg">{exp.position}</h3>
                            <p className="text-brand-400 font-medium">{exp.company}</p>
                            {exp.location && <p className="text-ink-500 text-sm">{exp.location}</p>}
                          </div>
                          <span className="text-ink-500 text-sm whitespace-nowrap font-mono">
                            {formatDate(exp.start_date)} — {exp.is_current ? 'Present' : formatDate(exp.end_date)}
                          </span>
                        </div>
                        {exp.description && <p className="text-ink-400 text-sm mb-3">{exp.description}</p>}
                        {exp.achievements?.length > 0 && (
                          <ul className="space-y-1 mb-3">
                            {exp.achievements.map((a, ai) => (
                              <li key={ai} className="text-ink-400 text-sm flex gap-2">
                                <span className="text-brand-400 mt-0.5">▸</span> {a}
                              </li>
                            ))}
                          </ul>
                        )}
                        {exp.tech_stack?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {exp.tech_stack.map(t => <span key={t} className="tech-tag text-xs">{t}</span>)}
                          </div>
                        )}
                          </div>
                        </TiltCard>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* What I do (education, certifications and awards live on the Resume page) */}
      <ServicesSection />
    </>
  )
}
