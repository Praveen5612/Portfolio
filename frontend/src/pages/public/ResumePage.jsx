import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowDownTrayIcon, DocumentTextIcon, EyeIcon, AcademicCapIcon, TrophyIcon } from '@heroicons/react/24/outline'
import { resumeApi } from '../../services/resume.api.js'
import { experienceApi } from '../../services/experience.api.js'
import { skillsApi } from '../../services/skills.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import { getVisitorId, getSessionId, trackEvent } from '../../utils/analytics.js'
import { getImageUrl } from './ProjectsPage.jsx'
import toast from 'react-hot-toast'

export default function ResumePage() {
  const { settings } = useSettings()
  const [resume, setResume] = useState(null)
  const [experience, setExperience] = useState([])
  const [skills, setSkills] = useState([])
  const [education, setEducation] = useState([])
  const [certifications, setCertifications] = useState([])
  const [achievements, setAchievements] = useState([])

  useEffect(() => {
    resumeApi.getActive().then(r => setResume(r.data)).catch(() => {})
    experienceApi.getAll().then(r => setExperience(r.data || [])).catch(() => {})
    skillsApi.getAll().then(r => setSkills(r.data || [])).catch(() => {})
    resumeApi.getEducation().then(r => setEducation(r.data || [])).catch(() => {})
    resumeApi.getCertifications().then(r => setCertifications(r.data || [])).catch(() => {})
    resumeApi.getAchievements().then(r => setAchievements(r.data || [])).catch(() => {})
  }, [])

  const handleDownload = async () => {
    if (!resume) return toast.error('No resume available')
    try {
      await resumeApi.download(resume.id, { visitor_id: getVisitorId(), session_id: getSessionId() })
      const link = document.createElement('a')
      link.href = getImageUrl(resume.file_path)
      link.download = resume.file_name || 'G_Praveen_Kumar_Reddy_Resume.pdf'
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      trackEvent('resume_download', { resume_id: resume.id })
      toast.success('Download started!')
    } catch { toast.error('Download failed') }
  }

  const grouped = skills.reduce((acc, s) => { if (!acc[s.category]) acc[s.category] = []; acc[s.category].push(s); return acc }, {})
  const fmtDate = d => d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'Present'

  return (
    <>
      <Helmet><title>{`Resume | ${settings.site_name || 'Portfolio'}`}</title></Helmet>
      <section className="py-20 min-h-screen bg-slate-950">
        <div className="container-custom max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12 border-b border-slate-800 pb-8">
            <div>
              <span className="text-blue-400 font-semibold text-xs tracking-widest uppercase mb-1 block">Curriculum Vitae</span>
              <h1 className="section-title text-4xl font-display font-extrabold mb-2 text-white">G Praveen Kumar Reddy</h1>
              <p className="text-slate-400 text-sm">Software Developer | Python, AI/ML, Generative AI & Full-Stack Backend</p>
            </div>
            {resume && (
              <div className="flex gap-3 shrink-0">
                <a 
                  href={getImageUrl(resume.file_path)} 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold border border-slate-700 flex items-center gap-2 text-sm transition-all shadow-lg"
                  onClick={() => trackEvent('resume_view', { resume_id: resume.id })}
                >
                  <EyeIcon className="w-5 h-5 text-blue-400" />
                  View PDF
                </a>
                <button onClick={handleDownload} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center gap-2 text-sm transition-all shadow-lg shadow-blue-500/25">
                  <ArrowDownTrayIcon className="w-5 h-5" />
                  Download PDF
                </button>
              </div>
            )}
          </motion.div>

          {!resume && (
            <div className="card p-8 text-center mb-8 bg-slate-900/50 border-slate-800">
              <DocumentTextIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-500">Resume will be available soon</p>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mb-12">
              <h2 className="text-xl font-bold text-white mb-6 pb-3 border-b border-slate-800 flex items-center gap-2">
                <AcademicCapIcon className="w-6 h-6 text-blue-400" /> Education
              </h2>
              <div className="space-y-4">
                {education.map(edu => (
                  <div key={edu.id} className="card p-6 bg-slate-900/70 border-white/5 hover:border-blue-500/30 transition-all rounded-2xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-white font-bold text-lg font-display">{edu.institution}</h3>
                      <span className="text-slate-400 text-xs font-mono px-3 py-1 bg-slate-800 rounded-full w-fit">{edu.start_year} – {edu.end_year}</span>
                    </div>
                    <p className="text-blue-400 text-sm font-semibold mb-2">{edu.degree}</p>
                    {edu.gpa && <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-md border border-emerald-500/20">{edu.gpa}</span>}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12">
              <h2 className="text-xl font-bold text-white mb-6 pb-3 border-b border-slate-800 flex items-center gap-2">
                <DocumentTextIcon className="w-6 h-6 text-blue-400" /> Professional Experience
              </h2>
              <div className="space-y-6">
                {experience.map(exp => {
                  const achList = Array.isArray(exp.achievements) ? exp.achievements : typeof exp.achievements === 'string' ? JSON.parse(exp.achievements || '[]') : []
                  const techList = Array.isArray(exp.tech_stack) ? exp.tech_stack : typeof exp.tech_stack === 'string' ? JSON.parse(exp.tech_stack || '[]') : []
                  return (
                    <div key={exp.id} className="card p-6 bg-slate-900/70 border-white/5 hover:border-blue-500/30 transition-all rounded-2xl">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-white font-bold text-lg">{exp.position}</h3>
                          <p className="text-blue-400 text-sm font-medium">{exp.company} {exp.location && <span className="text-slate-500">— {exp.location}</span>}</p>
                        </div>
                        <span className="text-slate-400 text-xs font-mono px-3 py-1 bg-slate-800 rounded-full w-fit">{fmtDate(exp.start_date)} – {exp.is_current ? 'Present' : fmtDate(exp.end_date)}</span>
                      </div>
                      {exp.description && <p className="text-slate-300 text-sm mb-4 leading-relaxed">{exp.description}</p>}
                      {achList.length > 0 && (
                        <ul className="space-y-2 mb-4">
                          {achList.map((a, i) => (
                            <li key={i} className="text-slate-300 text-xs leading-normal flex items-start gap-2">
                              <span className="text-emerald-400 shrink-0 mt-0.5">▸</span>
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {techList.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                          {techList.map(t => <span key={t} className="px-2.5 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-md">{t}</span>)}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* Certifications & Achievements */}
          {(certifications.length > 0 || achievements.length > 0) && (
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {certifications.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <h2 className="text-xl font-bold text-white mb-6 pb-3 border-b border-slate-800 flex items-center gap-2">
                    <TrophyIcon className="w-6 h-6 text-amber-400" /> Certifications
                  </h2>
                  <div className="space-y-3">
                    {certifications.map(c => (
                      <div key={c.id} className="card p-4 bg-slate-900/70 border-white/5 rounded-xl">
                        <h4 className="text-white font-bold text-sm mb-1">{c.title}</h4>
                        <p className="text-blue-400 text-xs font-semibold">{c.issuer}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {achievements.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <h2 className="text-xl font-bold text-white mb-6 pb-3 border-b border-slate-800 flex items-center gap-2">
                    <TrophyIcon className="w-6 h-6 text-emerald-400" /> Key Achievements
                  </h2>
                  <div className="space-y-3">
                    {achievements.map(a => (
                      <div key={a.id} className="card p-4 bg-slate-900/70 border-white/5 rounded-xl">
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <h4 className="text-white font-bold text-sm">{a.title}</h4>
                          {a.year && <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">{a.year}</span>}
                        </div>
                        <p className="text-slate-400 text-xs mb-1">{a.organization}</p>
                        {a.description && <p className="text-slate-300 text-xs leading-relaxed">{a.description}</p>}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Technical Skills */}
          {Object.keys(grouped).length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <h2 className="text-xl font-bold text-white mb-6 pb-3 border-b border-slate-800">Technical Skills</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {Object.entries(grouped).map(([cat, items]) => (
                  <div key={cat} className="card p-5 bg-slate-900/70 border-white/5 rounded-2xl">
                    <h3 className="text-blue-400 text-xs font-bold uppercase tracking-wider mb-3">{cat}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map(s => <span key={s.id} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700">{s.name}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
