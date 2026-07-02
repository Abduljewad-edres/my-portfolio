import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../data/projects.js'

function Projects() {
  return (
    <section className="page-panel">
      <div className="section-intro">
        <p className="eyebrow">Projects</p>
        <h1>My project's Sample.</h1>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
