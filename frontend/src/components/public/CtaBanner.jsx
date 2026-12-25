import { Link } from 'react-router'
import { ArrowRightIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { FiLinkedin } from 'react-icons/fi'
import ScrollReveal from '../animations/ScrollReveal.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'

export default function CtaBanner() {
  const { socialLinks } = useSettings()
  const linkedin = socialLinks.find((l) => l.icon?.toLowerCase() === 'linkedin')

  return (
    <section className="py-20">
      <div className="container-custom">
        <ScrollReveal>
          <div className="relative rounded-3xl bg-ink-900 border border-brand-500/30 p-10 md:p-14 text-center overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-48 bg-brand-500/15 rounded-full blur-[90px] pointer-events-none" />

            <span className="relative text-brand-400 font-bold text-xs tracking-widest uppercase mb-4 block">
              Open to work
            </span>
            <h2 className="relative text-3xl md:text-5xl font-display font-extrabold text-white mb-5 leading-tight max-w-3xl mx-auto">
              Let's build your next <span className="gradient-text">product</span>
            </h2>
            <p className="relative text-ink-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Hiring a full-stack or backend developer, or need APIs, dashboards and deployments done right? Let's talk.
            </p>

            <div className="relative flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary px-8 py-4">
                <EnvelopeIcon className="w-5 h-5" /> Start a conversation <ArrowRightIcon className="w-5 h-5" />
              </Link>
              {linkedin && (
                <a href={linkedin.url} target="_blank" rel="noreferrer" className="btn-secondary px-7 py-4">
                  <FiLinkedin className="w-5 h-5 text-brand-400" /> LinkedIn
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
