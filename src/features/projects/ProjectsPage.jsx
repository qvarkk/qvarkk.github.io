export default function ProjectsPage({ text }) {
  return (
    <section className="page projects-page">
      <header className="page-head">
        <p className="eyebrow">{text.eyebrow}</p>
        <h1 className="page-title">{text.title}</h1>
        <p className="projects-note">{text.note}</p>
      </header>

      <div className="projects-list">
        {text.items.map((project) => (
          <article className="project-card card" key={project.name}>
            <div className="project-head">
              <h2 className="project-name">{project.name}</h2>
              <span className="project-type">{project.type}</span>
            </div>

            <p className="project-description">{project.description}</p>

            <ul className="chip-list project-stack" aria-label={text.stackLabel}>
              {project.stack.map((tech) => (
                <li className="chip" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>

            {project.links?.length > 0 && (
              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    className="project-link"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
