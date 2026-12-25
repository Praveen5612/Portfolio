import { usePublicData } from '../../hooks/usePublicData.js'
import snapshot from '../../data/snapshot.json'
import { FiCode, FiServer, FiCloud, FiCpu, FiCheckCircle, FiLayout, FiBarChart2, FiLock, FiDatabase } from 'react-icons/fi'
import { servicesApi } from '../../services/services.api.js'
import ScrollReveal from '../animations/ScrollReveal.jsx'

const iconMap = {
  code: FiCode,
  server: FiServer,
  cloud: FiCloud,
  cpu: FiCpu,
  layout: FiLayout,
  chart: FiBarChart2,
  lock: FiLock,
  database: FiDatabase,
}

export default function ServicesSection() {
  const [services] = usePublicData('services', () => servicesApi.getAll(), snapshot.services)

  if (!services.length) return null

  return (
    <section className="py-24 bg-ink-950/80 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-400 font-semibold text-xs tracking-widest uppercase mb-3 block">
              Core Capabilities & Expertise
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
              What I <span className="gradient-text">Do & Build</span>
            </h2>
            <div className="h-1.5 w-20 bg-linear-to-r from-brand-500 to-brand-500 rounded-full mx-auto shadow-lg shadow-brand-500/20" />
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || FiCode
            const tags = Array.isArray(service.tags)
              ? service.tags
              : typeof service.tags === 'string'
              ? JSON.parse(service.tags || '[]')
              : []

            return (
              <ScrollReveal key={service.id} delay={i * 0.1}>
                  <div className="h-full card p-7 hover:border-brand-500/40 transition-colors flex flex-col justify-between group">
                    <div>
                      <div className="w-12 h-12 bg-brand-500/10 border border-brand-500/30 rounded-xl flex items-center justify-center mb-5 text-brand-400 group-hover:bg-brand-500 group-hover:text-ink-950 transition-colors">
                        <Icon className="w-7 h-7" />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-4 font-display group-hover:text-brand-400 transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-ink-300 text-sm leading-relaxed mb-6 font-normal">
                        {service.description}
                      </p>
                    </div>

                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-6 border-t border-ink-800/80 mt-auto">
                        {tags.map((tag, tidx) => (
                          <span key={tidx} className="px-3 py-1 bg-ink-800/80 text-brand-300 text-xs font-semibold rounded-lg border border-ink-700/60 flex items-center gap-1.5">
                            <FiCheckCircle className="w-3 h-3 text-brand-400" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
