import { useEffect, useState } from 'react'
import { AcademicCapIcon, CheckBadgeIcon } from '@heroicons/react/24/outline'
import { resumeApi } from '../../services/resume.api.js'
import ScrollReveal from '../animations/ScrollReveal.jsx'
import TiltCard from '../animations/TiltCard.jsx'

export default function EducationSection() {
  const [education, setEducation] = useState([])
  const [certifications, setCertifications] = useState([])

  useEffect(() => {
    resumeApi.getEducation().then(r => setEducation(r.data || [])).catch(() => {})
    resumeApi.getCertifications().then(r => setCertifications(r.data || [])).catch(() => {})
  }, [])

  if (!education.length && !certifications.length) return null

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 font-semibold text-xs tracking-widest uppercase mb-3 block">
              Academic & Verified Credentials
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
              Education & <span className="gradient-text">Certifications</span>
            </h2>
            <div className="h-1.5 w-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mx-auto shadow-lg shadow-blue-500/20" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Education List */}
          {education.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <AcademicCapIcon className="w-6 h-6 text-blue-400" /> Academic Degree
              </h3>
              <div className="space-y-6">
                {education.map((edu, i) => (
                  <ScrollReveal key={edu.id || i} delay={i * 0.1}>
                    <TiltCard>
                      <div className="p-7 bg-slate-900/80 border border-white/10 rounded-2xl shadow-xl hover:border-blue-500/40 transition-all backdrop-blur-xl">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-white font-bold text-lg font-display">{edu.institution}</h4>
                          <span className="text-slate-400 text-xs font-mono px-3 py-1 bg-slate-800 rounded-full">{edu.start_year} – {edu.end_year}</span>
                        </div>
                        <p className="text-blue-400 text-sm font-semibold mb-3">{edu.degree}</p>
                        {edu.gpa && (
                          <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20">
                            {edu.gpa}
                          </span>
                        )}
                      </div>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Certifications List */}
          {certifications.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <CheckBadgeIcon className="w-6 h-6 text-emerald-400" /> Certifications & Courses
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <ScrollReveal key={cert.id || i} delay={i * 0.1}>
                    <TiltCard>
                      <div className="p-6 bg-slate-900/80 border border-white/10 rounded-2xl shadow-xl hover:border-emerald-500/40 transition-all backdrop-blur-xl flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-bold text-base mb-1">{cert.title}</h4>
                          <p className="text-emerald-400 text-xs font-semibold">{cert.issuer}</p>
                        </div>
                        {cert.credential_url && (
                          <a href={cert.credential_url} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline">
                            Verify ↗
                          </a>
                        )}
                      </div>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
