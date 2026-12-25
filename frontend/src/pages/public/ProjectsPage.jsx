import { usePublicData } from '../../hooks/usePublicData.js'
import snapshot from '../../data/snapshot.json'
import { projectsApi } from '../../services/projects.api.js'
import { useSettings } from '../../context/SettingsContext.jsx'
import ScrollReveal from '../../components/animations/ScrollReveal.jsx'
import ProjectCard from '../../components/public/ProjectCard.jsx'

export default function ProjectsPage() {
  const { settings } = useSettings()
  const [projects, loading] = usePublicData('projects', () => projectsApi.getAll(), snapshot.projects)

  return (
    <>
      <title>{`Projects | ${settings.site_name}`}</title>

      <section className="pt-32 pb-20 min-h-screen">
        <div className="container-custom">
          <ScrollReveal>
            <div className="mb-14 max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">Projects</h1>
              <div className="h-1 w-20 bg-brand-500 rounded-full mb-6" />
              <p className="text-lg text-ink-400 leading-relaxed">
                Production platforms, management systems and web applications I've built. Open a project for the full details.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading
              ? [...Array(6)].map((_, i) => (
                  <div key={i} className="card p-6 animate-pulse">
                    <div className="h-3 bg-ink-800 rounded-sm w-1/3 mb-5" />
                    <div className="h-6 bg-ink-800 rounded-sm w-3/4 mb-4" />
                    <div className="h-3 bg-ink-800 rounded-sm w-full mb-2" />
                    <div className="h-3 bg-ink-800 rounded-sm w-2/3" />
                  </div>
                ))
              : projects.map((project, i) => (
                  <ScrollReveal key={project.id} delay={(i % 3) * 0.08}>
                    <ProjectCard project={project} />
                  </ScrollReveal>
                ))}
          </div>
        </div>
      </section>
    </>
  )
}
