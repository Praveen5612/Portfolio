import { useEffect, useState } from 'react'
import { usePublicData } from '../../hooks/usePublicData.js'
import snapshot from '../../data/snapshot.json'
import { safeHtml } from '../../utils/sanitize.js'
import { ArrowDownTrayIcon, EyeIcon, AcademicCapIcon, CheckBadgeIcon, TrophyIcon, BriefcaseIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { experienceApi } from '../../services/experience.api.js'
import { resumeApi } from '../../services/resume.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import { getVisitorId, getSessionId, trackEvent } from '../../utils/analytics.js'
import { fileUrl } from '../../utils/fileUrl.js'
import ScrollReveal from '../../components/animations/ScrollReveal.jsx'
import CountUp from '../../components/animations/CountUp.jsx'
import ServicesSection from '../../components/public/ServicesSection.jsx'

const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'Present'

const SectionTitle = ({ icon: Icon, children }) => (
  <h2 className="text-2xl font-bold font-display text-white mb-8 flex items-center gap-3">
    <Icon className="w-6 h-6 text-brand-400" /> {children}
  </h2>
)

export default function AboutPage() {
  const { settings } = useSettings()
  const [experience] = usePublicData('experience', () => experienceApi.getAll(), snapshot.experience)
  const [education] = usePublicData('education', () => resumeApi.getEducation(), snapshot.education)
  const [certifications] = usePublicData('certifications', () => resumeApi.getCertifications(), snapshot.certifications)
  const [achievements] = usePublicData('achievements', () => resumeApi.getAchievements(), snapshot.achievements)
  const [resume, setResume] = useState(null)
  const stats = (() => { try { return JSON.parse(settings.stats || '[]') } catch { return [] } })()

  useEffect(() => {
    resumeApi.getActive().then((r) => setResume(r.data)).catch(() => {})
  }, [])

  const downloadResume = async () => {
    if (!resume) return
    try {
      await resumeApi.download(resume.id, { visitor_id: getVisitorId(), session_id: getSessionId() })
      trackEvent('resume_download', { resume_id: resume.id })
    } catch { /* counting is best-effort; the download still starts */ }
    window.open(`${fileUrl(resume.file_path)}?download=1`, '_blank', 'noopener')
    toast.success('Download started')
  }

  return (
    <>
      <title>{`About | ${settings.site_name}`}</title>

      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute -top-40 right-0 w-[700px] h-[500px] bg-brand-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container-custom relative z-10">
          {/* Intro + resume */}
          <ScrollReveal>
            <h1 className="text-5xl md:text-6xl font-bold font-display text-white mb-6">About Me</h1>
            <div className="h-1 w-20 bg-brand-500 rounded-full mb-8" />
            <div
              className="text-ink-300 text-lg leading-relaxed max-w-4xl whitespace-pre-wrap"
              dangerouslySetInnerHTML={safeHtml(settings.about_long || settings.about_text)}
            />
            {resume && (
              <div className="flex flex-wrap gap-3 mt-8">
                <button onClick={downloadResume} className="btn-primary">
                  <ArrowDownTrayIcon className="w-5 h-5" /> Download Resume
                </button>
                <a
                  href={fileUrl(resume.file_path)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('resume_view', { resume_id: resume.id })}
                  className="btn-secondary"
                >
                  <EyeIcon className="w-5 h-5" /> View PDF
                </a>
              </div>
            )}
          </ScrollReveal>

          {/* Stats */}
          {stats.length > 0 && (
            <ScrollReveal>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-14 py-8 border-y border-ink-800/60">
                {stats.map((stat) => (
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
        </div>
      </section>

      {/* Experience */}
      {experience.length > 0 && (
        <section className="py-16">
          <div className="container-custom">
            <ScrollReveal><SectionTitle icon={BriefcaseIcon}>Work Experience</SectionTitle></ScrollReveal>
            <div className="relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-ink-700" />
              <div className="space-y-6">
                {experience.map((exp, i) => (
                  <ScrollReveal key={exp.id} delay={i * 0.08}>
                    <div className="relative pl-10">
                      <div className="absolute left-0 top-7 w-[15px] h-[15px] rounded-full bg-brand-500 ring-4 ring-brand-500/15" />
                      <div className="card p-6 md:p-8 hover:border-brand-500/40 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-white font-semibold text-lg">{exp.position}</h3>
                            <p className="text-brand-400 font-medium">
                              {exp.company}{exp.location && <span className="text-ink-500 font-normal"> · {exp.location}</span>}
                            </p>
                          </div>
                          <span className="text-ink-500 text-sm whitespace-nowrap font-mono">
                            {formatDate(exp.start_date)} — {exp.is_current ? 'Present' : formatDate(exp.end_date)}
                          </span>
                        </div>
                        {exp.description && <p className="text-ink-300 text-sm mb-3">{exp.description}</p>}
                        {exp.achievements?.length > 0 && (
                          <ul className="space-y-1.5 mb-4">
                            {exp.achievements.map((a, ai) => (
                              <li key={ai} className="text-ink-400 text-sm flex gap-2">
                                <span className="text-brand-400 mt-0.5">▸</span> {a}
                              </li>
                            ))}
                          </ul>
                        )}
                        {exp.tech_stack?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {exp.tech_stack.map((t) => <span key={t} className="tech-tag text-xs">{t}</span>)}
                          </div>
                        )}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Education | Achievements & certifications */}
      {(education.length > 0 || certifications.length > 0 || achievements.length > 0) && (
        <section className="py-16">
          <div className="container-custom grid lg:grid-cols-2 gap-12">
            {education.length > 0 && (
              <div>
                <ScrollReveal><SectionTitle icon={AcademicCapIcon}>Education</SectionTitle></ScrollReveal>
                <div className="space-y-4">
                  {education.map((edu, i) => (
                    <ScrollReveal key={edu.id} delay={i * 0.08}>
                      <div className="card p-5">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-white font-semibold">{edu.institution}</h3>
                          <span className="text-ink-500 text-xs font-mono whitespace-nowrap">{edu.start_year} – {edu.end_year}</span>
                        </div>
                        <p className="text-brand-400 text-sm mt-1">{edu.degree}</p>
                        {edu.gpa && <span className="badge-green mt-3">{edu.gpa}</span>}
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-12">
              {achievements.length > 0 && (
                <div>
                  <ScrollReveal><SectionTitle icon={TrophyIcon}>Achievements</SectionTitle></ScrollReveal>
                  <div className="space-y-4">
                    {achievements.map((a, i) => (
                      <ScrollReveal key={a.id} delay={i * 0.08}>
                        <div className="card p-5 border-brand-500/30">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-white font-semibold">{a.title}</h3>
                            {a.year && <span className="badge-green">{a.year}</span>}
                          </div>
                          {a.organization && <p className="text-brand-400 text-sm mt-1">{a.organization}</p>}
                          {a.description && <p className="text-ink-400 text-sm mt-2">{a.description}</p>}
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              )}

              {certifications.length > 0 && (
                <div>
                  <ScrollReveal><SectionTitle icon={CheckBadgeIcon}>Certifications</SectionTitle></ScrollReveal>
                  <div className="space-y-3">
                    {certifications.map((c, i) => (
                      <ScrollReveal key={c.id} delay={i * 0.08}>
                        <div className="card px-5 py-4 flex items-center justify-between gap-3">
                          <h3 className="text-white text-sm font-medium">{c.title}</h3>
                          <span className="text-brand-400 text-xs font-semibold whitespace-nowrap">{c.issuer}</span>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* What I do */}
      <ServicesSection />
    </>
  )
}
