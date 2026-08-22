import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrophyIcon, SparklesIcon } from '@heroicons/react/24/outline'
import { resumeApi } from '../../services/resume.api.js'
import ScrollReveal from '../animations/ScrollReveal.jsx'

export default function AwardsSection() {
  const [achievements, setAchievements] = useState([])

  useEffect(() => {
    resumeApi.getAchievements()
      .then(r => setAchievements(r.data || []))
      .catch(() => {})
  }, [])

  if (!achievements.length) return null

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-400 font-semibold text-xs tracking-widest uppercase mb-2 block">
              Honors & Recognition
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white">
              Hackathon & <span className="text-amber-400">Awards</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto space-y-6">
          {achievements.map((item, i) => (
            <ScrollReveal key={item.id || i} delay={i * 0.1}>
              <div className="relative p-8 rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900/90 to-slate-950 border border-amber-500/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl group hover:border-amber-400/60 transition-all">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                    <TrophyIcon className="w-9 h-9" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-2xl font-bold text-white font-display">{item.title}</h3>
                      {item.year && (
                        <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-bold rounded-full border border-amber-500/30">
                          {item.year}
                        </span>
                      )}
                    </div>
                    <p className="text-blue-400 font-semibold text-sm mb-2">{item.organization}</p>
                    {item.description && (
                      <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
