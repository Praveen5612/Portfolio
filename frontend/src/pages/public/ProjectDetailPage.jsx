import { Link, useParams } from 'react-router'
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub, FiCheckCircle, FiClock, FiUser, FiMonitor } from 'react-icons/fi'
import { usePublicData } from '../../hooks/usePublicData.js'
import snapshot from '../../data/snapshot.json'
import { projectsApi } from '../../services/projects.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import { trackProjectClick } from '../../utils/analytics.js'
import { safeHtml } from '../../utils/sanitize.js'
import ScrollReveal from '../../components/animations/ScrollReveal.jsx'
import { projectPath } from '../../components/public/ProjectCard.jsx'

const matches = (slug) => (p) => p.slug === slug || String(p.id) === slug

export default function ProjectDetailPage() {
  const { slug } = useParams()
  // Remount per project so the data hook starts fresh when moving to the next/previous project.
  return <ProjectDetail key={slug} slug={slug} />
}

function ProjectDetail({ slug }) {
  const { settings } = useSettings()
  const [projects] = usePublicData('projects', () => projectsApi.getAll(), snapshot.projects)
  const known = projects.find(matches(slug)) ?? snapshot.projects.find(matches(slug))
  const [project, loading] = usePublicData(`project:${slug}`, () => projectsApi.getById(slug), known)

  if (!project) {
    return (
      <section className="pt-40 pb-24 min-h-[70vh]">
        <div className="container-custom text-center">
          <title>{`Project not found | ${settings.site_name}`}</title>
          {loading ? (
            <p className="text-ink-500">Loading…</p>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-white mb-4">Project not found</h1>
              <Link to="/projects" className="btn-secondary"><FiArrowLeft /> All projects</Link>
            </>
          )}
        </div>
      </section>
    )
  }

  const features = Array.isArray(project.features) ? project.features : []
  const tech = Array.isArray(project.tech_stack) ? project.tech_stack : []
  const index = projects.findIndex(matches(slug))
  const prev = index > 0 ? projects[index - 1] : null
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null
  const facts = [
    { icon: FiUser, label: 'Role', value: project.role },
    { icon: FiClock, label: 'Duration', value: project.duration },
    { icon: FiMonitor, label: 'Platform', value: project.platform },
  ].filter((f) => f.value)

  return (
    <>
      <title>{`${project.meta_title || project.title} | ${settings.site_name}`}</title>
      <meta name="description" content={project.meta_description || project.brief || ''} />

      <section className="pt-32 pb-20">
        <div className="container-custom">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-ink-400 hover:text-brand-400 transition-colors mb-10">
            <FiArrowLeft /> All projects
          </Link>

          <ScrollReveal>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {project.featured ? <span className="badge-green">Featured</span> : null}
              {project.status && <span className="badge-gray capitalize">{project.status}</span>}
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight mb-5 max-w-4xl">{project.title}</h1>
            {project.brief && <p className="text-xl text-ink-300 leading-relaxed max-w-3xl">{project.brief}</p>}
          </ScrollReveal>

          <div className="grid lg:grid-cols-[1fr_320px] gap-10 mt-14">
            {/* Main */}
            <div className="space-y-12 min-w-0">
              {(project.long_description || project.description) && (
                <ScrollReveal>
                  <h2 className="text-xl font-bold text-white mb-4">Overview</h2>
                  {project.long_description ? (
                    <div className="text-ink-300 leading-relaxed whitespace-pre-wrap" dangerouslySetInnerHTML={safeHtml(project.long_description)} />
                  ) : (
                    <p className="text-ink-300 leading-relaxed whitespace-pre-wrap">{project.description}</p>
                  )}
                </ScrollReveal>
              )}

              {features.length > 0 && (
                <ScrollReveal>
                  <h2 className="text-xl font-bold text-white mb-5">Key features</h2>
                  <ul className="space-y-3">
                    {features.map((f, i) => (
                      <li key={i} className="flex gap-3 text-ink-300 leading-relaxed">
                        <FiCheckCircle className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" /> <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28 self-start">
              {facts.length > 0 && (
                <div className="card p-6 space-y-4">
                  {facts.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon className="w-4 h-4 text-brand-400 mt-1 shrink-0" />
                      <div>
                        <p className="text-ink-500 text-xs uppercase tracking-wider">{label}</p>
                        <p className="text-white text-sm capitalize">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tech.length > 0 && (
                <div className="card p-6">
                  <p className="text-ink-500 text-xs uppercase tracking-wider mb-3">Tech stack</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tech.map((t) => <span key={t} className="tech-tag text-xs">{t}</span>)}
                  </div>
                </div>
              )}

              {(project.url || project.github_url) && (
                <div className="space-y-3">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" onClick={() => trackProjectClick(project.id, 'live')} className="btn-primary w-full justify-center">
                      <FiExternalLink /> Visit live site
                    </a>
                  )}
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" onClick={() => trackProjectClick(project.id, 'github')} className="btn-secondary w-full justify-center">
                      <FiGithub /> Source code
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>

          {/* Previous / next */}
          {(prev || next) && (
            <nav className="grid sm:grid-cols-2 gap-4 mt-20 pt-10 border-t border-ink-800">
              {prev ? (
                <Link to={projectPath(prev)} className="card p-5 hover:border-brand-500/50 transition-colors">
                  <span className="text-ink-500 text-xs flex items-center gap-1.5"><FiArrowLeft /> Previous</span>
                  <span className="text-white font-semibold mt-1 block">{prev.title}</span>
                </Link>
              ) : <span />}
              {next && (
                <Link to={projectPath(next)} className="card p-5 text-right hover:border-brand-500/50 transition-colors">
                  <span className="text-ink-500 text-xs flex items-center justify-end gap-1.5">Next <FiArrowRight /></span>
                  <span className="text-white font-semibold mt-1 block">{next.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  )
}
