const icons = {
  "file-text": "📄",
  pizza: "🍕",
  lock: "🔒",
  brain: "🧠",
};

const linkClass =
  "text-xs text-text-accent border border-border-accent px-2 py-1 rounded-md hover:bg-bg-card transition-all";

export default function ProjectCard({ project }) {
  return (
    <div className="h-full flex flex-col bg-bg-card rounded-2xl border border-border-default overflow-hidden hover:border-accent-primary transition-colors">
      <div className="project-img h-36 flex items-center justify-center text-5xl bg-linear-to-br from-accent-dark/60 to-bg-card">
        <span aria-hidden="true">{icons[project.icon] ?? "💻"}</span>
      </div>
      <div className="project-desc bg-bg-secondary flex-1 px-4 py-3">
        <span className="project-desc-header flex justify-between items-center my-2">
          <h3 className="text-base">{project.title}</h3>
          {project.featured && (
            <p className="text-[12px] px-3 py-0.5 flex items-center justify-center border border-accent-light bg-bg-card text-text-accent rounded-2xl">
              Featured
            </p>
          )}
        </span>
        <p className="text-[13px] text-text-secondary">{project.description}</p>
        <div className="my-3">
          {project.tags.map((tag) => (
            <span
              className="capsule inline-block bg-bg-primary mr-2 mb-2 text-text-secondary text-xs px-2 py-0.5 rounded border border-border-accent"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="links flex gap-2">
          {project.liveUrl && (
            <a className={linkClass} href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Demo ↗
            </a>
          )}
          {project.githubUrl && (
            <a className={linkClass} href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
