import { Link } from 'react-router'
import { FiArrowRight, FiClock, FiUser } from 'react-icons/fi'
import { trackProjectClick } from '../../utils/analytics.js'

/** Address of a project's detail page (slug when there is one). */
export const projectPath = (project) => `/projects/${project.slug || project.id}`

/**
 * Text-only project card. The whole card opens the project's detail page; links to the live site
 * and source code live there. Hover only changes colors (no movement).
 */
export default function ProjectCard({ project }) {
  const tech = Array.isArray(project.tech_stack) ? project.tech_stack : []

  return (
    <Link
      to={projectPath(project)}
      onClick={() => trackProjectClick(project.id, 'view')}
      className="group card h-full p-6 flex flex-col transition-colors duration-200 hover:border-brand-500/50 hover:bg-ink-800/70 focus-visible:outline-2 focus-visible:outline-brand-500"
    >
      <div className="flex items-center justify-between gap-3 mb-4 text-xs text-ink-500">
        <span className="flex items-center gap-1.5 truncate">
          {project.role && <><FiUser className="w-3.5 h-3.5 shrink-0" /> <span className="truncate">{project.role}</span></>}
        </span>
        {project.featured ? <span className="badge-green shrink-0">Featured</span> : null}
      </div>

      <h3 className="text-white font-bold text-xl font-display tracking-tight mb-3 group-hover:text-brand-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-ink-400 text-sm leading-relaxed line-clamp-3 mb-5">
        {project.brief || project.description}
      </p>

      {tech.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {tech.slice(0, 4).map((t) => <span key={t} className="tech-tag text-xs">{t}</span>)}
          {tech.length > 4 && <span className="tech-tag text-xs text-ink-500">+{tech.length - 4}</span>}
        </div>
      )}

      <div className="mt-auto pt-4 border-t border-ink-800 flex items-center justify-between text-xs">
        <span className="text-ink-500 flex items-center gap-1.5">
          {project.duration && <><FiClock className="w-3.5 h-3.5" /> {project.duration}</>}
        </span>
        <span className="font-semibold text-brand-400 flex items-center gap-1.5">
          View details <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
