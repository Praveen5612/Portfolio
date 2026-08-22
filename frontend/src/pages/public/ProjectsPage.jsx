import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { FiGithub, FiExternalLink, FiClock, FiUser, FiCheckCircle, FiArrowRight, FiInfo } from 'react-icons/fi'
import { projectsApi } from '../../services/projects.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import { trackProjectClick } from '../../utils/analytics.js'

import ScrollReveal from '../../components/animations/ScrollReveal.jsx'
import TiltCard from '../../components/animations/TiltCard.jsx'

export const getImageUrl = (url) => {
  if (!url) return null
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const cleanBase = apiBase.endsWith('/') ? apiBase.slice(0, -1) : apiBase
  const cleanPath = url.startsWith('/') ? url : `/${url}`
  return `${cleanBase}${cleanPath}`
}

export default function ProjectsPage() {
  const { settings } = useSettings()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    projectsApi.getAll()
      .then(r => setProjects(r.data || []))
      .catch(() => { })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedProject])

  return (
    <>
      <Helmet><title>{`Featured Projects | ${settings.site_name || 'Portfolio'}`}</title></Helmet>

      <section className="py-24 bg-slate-950 min-h-screen relative overflow-hidden">
        {/* Abstract background gradient lights */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="container-custom relative z-10">
          <ScrollReveal>
            <div className="mb-16 text-center max-w-3xl mx-auto">
              <span className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3 block">
                Portfolio Showcase
              </span>
              <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight mb-6">
                Featured <span className="gradient-text">Projects</span>
              </h1>
              <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full mx-auto mb-6 shadow-lg shadow-blue-500/20" />
              <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed">
                Explore real-world production platforms, enterprise management systems, and web applications I've architected and built.
              </p>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card p-6 border-slate-800 bg-slate-900/50 animate-pulse border rounded-2xl">
                  <div className="w-full h-56 bg-slate-800/70 rounded-xl mb-6" />
                  <div className="h-7 bg-slate-800 rounded mb-3 w-3/4" />
                  <div className="h-4 bg-slate-800 rounded mb-2 w-full" />
                  <div className="h-4 bg-slate-800 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {projects.map((project, i) => {
                  const featuresList = Array.isArray(project.features)
                    ? project.features
                    : typeof project.features === 'string'
                    ? JSON.parse(project.features || '[]')
                    : []

                  const imgUrl = getImageUrl(project.thumbnail || project.cover_image)

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      key={project.id}
                    >
                      <TiltCard>
                        <div
                          onClick={() => {
                            trackProjectClick(project.id, 'view')
                            setSelectedProject(project)
                          }}
                          className="group relative h-full rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/95 border border-white/10 hover:border-blue-500/50 shadow-2xl hover:shadow-blue-500/10 overflow-hidden flex flex-col transition-all duration-300 cursor-pointer backdrop-blur-xl"
                        >
                          {/* Image Container */}
                          <div className="w-full relative h-[230px] overflow-hidden bg-slate-900 flex items-center justify-center p-2">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10 pointer-events-none" />
                            
                            {imgUrl ? (
                              <motion.img
                                whileHover={{ scale: 1.06 }}
                                transition={{ duration: 0.5 }}
                                src={imgUrl}
                                alt={project.title}
                                className="w-full h-full object-contain relative z-0 rounded-xl"
                                onError={(e) => {
                                  e.target.onerror = null
                                  e.target.style.display = 'none'
                                }}
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-blue-900/30 to-slate-900 flex items-center justify-center">
                                <span className="text-6xl opacity-30">⚡</span>
                              </div>
                            )}

                            {/* Top Badges */}
                            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                              {project.role && (
                                <span className="bg-slate-900/85 backdrop-blur-md text-blue-400 border border-blue-500/30 text-xs px-3 py-1.5 rounded-full font-semibold flex items-center gap-1.5 shadow-lg">
                                  <FiUser className="w-3 h-3" /> {project.role}
                                </span>
                              )}
                              {project.status === 'in_progress' ? (
                                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs px-3 py-1.5 rounded-full font-bold shadow-lg">
                                  In Development
                                </span>
                              ) : project.featured === 1 && (
                                <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg tracking-wider uppercase">
                                  Featured
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Card Content */}
                          <div className="p-6 md:p-7 flex flex-col flex-1">
                            <h3 className="text-white font-bold text-xl md:text-2xl font-display tracking-tight group-hover:text-blue-400 transition-colors mb-3">
                              {project.title}
                            </h3>

                            <p className="text-slate-300 text-sm leading-relaxed mb-5 line-clamp-3 font-normal">
                              {project.description || project.brief}
                            </p>

                            {/* Key Features Bullet Highlights */}
                            {featuresList.length > 0 && (
                              <div className="mb-6 space-y-2 flex-1">
                                {featuresList.slice(0, 3).map((feat, idx) => (
                                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-400">
                                    <FiCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <span className="line-clamp-1">{feat}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Card Footer / Action Button */}
                            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between mt-auto">
                              <span className="text-xs font-semibold text-blue-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                                View Full Details <FiArrowRight className="w-4 h-4" />
                              </span>

                              <div className="flex items-center gap-3" onClick={e => e.stopPropagation()}>
                                {project.url && (
                                  <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackProjectClick(project.id, 'live')}
                                    className="p-2 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white transition-all border border-blue-500/30"
                                    title="Live Website"
                                  >
                                    <FiExternalLink className="w-4 h-4" />
                                  </a>
                                )}
                                {project.github_url && (
                                  <a
                                    href={project.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackProjectClick(project.id, 'github')}
                                    className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all border border-slate-700"
                                    title="Source Code"
                                  >
                                    <FiGithub className="w-4 h-4" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] overflow-y-auto p-4 sm:p-6 md:p-8 flex items-center justify-center bg-slate-950/90 backdrop-blur-2xl"
            onClick={() => setSelectedProject(null)}
            onWheel={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative w-full max-w-4xl bg-slate-900 rounded-3xl shadow-2xl overflow-y-auto max-h-[85vh] border border-white/10 my-auto flex flex-col md:flex-row custom-scrollbar"
              onClick={e => e.stopPropagation()}
              onWheel={e => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 w-10 h-10 bg-slate-950/80 backdrop-blur-md hover:bg-red-500/30 text-slate-300 hover:text-white rounded-full flex items-center justify-center transition-all border border-white/10 shadow-lg"
              >
                ✕
              </button>

              {/* Image Section */}
              <div className="md:w-1/2 relative bg-slate-950 border-b md:border-b-0 md:border-r border-white/10 p-6 md:p-8 flex items-center justify-center min-h-[260px] md:min-h-full shrink-0">
                {getImageUrl(selectedProject.cover_image || selectedProject.thumbnail) ? (
                  <img
                    src={getImageUrl(selectedProject.cover_image || selectedProject.thumbnail)}
                    alt={selectedProject.title}
                    className="w-full max-h-[45vh] md:max-h-[55vh] object-contain rounded-2xl shadow-2xl border border-white/5"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.style.display = 'none'
                    }}
                  />
                ) : (
                  <span className="text-8xl opacity-20">🚀</span>
                )}
              </div>

              {/* Content Section */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-slate-900/90 flex-1">
                <div>
                  {/* Meta Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedProject.role && (
                      <span className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-semibold flex items-center gap-1.5">
                        <FiUser className="w-3.5 h-3.5" /> {selectedProject.role}
                      </span>
                    )}
                    {selectedProject.duration && (
                      <span className="px-3 py-1 bg-slate-800 text-slate-300 border border-slate-700 rounded-full text-xs font-semibold flex items-center gap-1.5">
                        <FiClock className="w-3.5 h-3.5" /> {selectedProject.duration}
                      </span>
                    )}
                    {selectedProject.status === 'in_progress' && (
                      <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold">
                        In Active Development
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4 font-display">
                    {selectedProject.title}
                  </h2>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                    {selectedProject.description}
                  </p>

                  {/* Key Features List */}
                  {selectedProject.features && (
                    <div className="mb-8">
                      <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3">Key Features & Architecture</h4>
                      <div className="space-y-2.5">
                        {(Array.isArray(selectedProject.features)
                          ? selectedProject.features
                          : JSON.parse(selectedProject.features || '[]')
                        ).map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-3 text-xs text-slate-300">
                            <FiCheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-normal">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions Footer */}
                <div className="flex flex-wrap gap-3 pt-6 border-t border-slate-800 mt-auto">
                  {selectedProject.url ? (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[140px] px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] text-sm"
                    >
                      <FiExternalLink className="w-4 h-4" /> Open Project Live
                    </a>
                  ) : (
                    <div className="flex-1 px-4 py-3 bg-slate-800/80 text-amber-300 text-xs font-medium rounded-xl flex items-center justify-center gap-2 border border-amber-500/20">
                      <FiInfo className="w-4 h-4 shrink-0" /> Live Domain Under Active Setup
                    </div>
                  )}
                  {selectedProject.github_url && (
                    <a
                      href={selectedProject.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all border border-slate-600 text-sm"
                    >
                      <FiGithub className="w-4 h-4" /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
