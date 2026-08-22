import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRightIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { FiLinkedin, FiGithub } from 'react-icons/fi'
import ScrollReveal from '../animations/ScrollReveal.jsx'

export default function CtaBanner() {
  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="relative rounded-3xl bg-gradient-to-r from-blue-900/60 via-indigo-900/60 to-purple-900/60 border border-blue-500/30 p-10 md:p-16 text-center shadow-2xl overflow-hidden backdrop-blur-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />

            <span className="text-blue-400 font-bold text-xs tracking-widest uppercase mb-4 block">
              Let's Collaborate
            </span>

            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6 leading-tight max-w-3xl mx-auto">
              Ready to build something <span className="gradient-text">extraordinary together?</span>
            </h2>

            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Whether you are looking to hire a full-time software developer, architect custom web systems, or build AI-driven applications — let's connect!
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl flex items-center gap-2 transition-all shadow-[0_0_25px_rgba(37,99,235,0.5)] text-base"
              >
                <EnvelopeIcon className="w-5 h-5" /> Start Conversation <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <a
                href="https://www.linkedin.com/in/praveen-reddy-gollapalli-6372a8299/"
                target="_blank"
                rel="noreferrer"
                className="px-7 py-4 bg-slate-900/90 hover:bg-slate-800 text-white font-bold rounded-2xl flex items-center gap-2 transition-all border border-slate-700 text-base"
              >
                <FiLinkedin className="w-5 h-5 text-blue-400" /> LinkedIn Profile
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
