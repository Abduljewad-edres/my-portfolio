function ProjectCard({ title, summary, stack, problem, demo, repo, tags, image }) {
  return (
    <article className="project-card">
      <div className="project-image-frame">
        {image ? (
          <img src={image} alt={`${title} screenshot`} />
        ) : (
          <div className="project-image-placeholder">Project image here</div>
        )}
      </div>
      <div className="project-card-header">
        <h3>{title}</h3>
        <div className="project-badges">
          {tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <p>{summary}</p>
      <div className="project-meta">
        <div>
          <strong>Stack</strong>
          <p>{stack}</p>
        </div>
        <div>
          <strong>Problem solved</strong>
          <p>{problem}</p>
        </div>
      </div>
      <div className="project-actions">
        <a href={demo} target="_blank" rel="noreferrer" className="button button-secondary">
          Live demo
        </a>
        <a href={repo} target="_blank" rel="noreferrer" className="button button-primary">
          GitHub
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
