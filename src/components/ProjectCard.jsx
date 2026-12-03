export default function ProjectCard({ project }) {
  return (
    <div className="h-80 flex flex-col bg-bg-card rounded-2xl">
      <div className="project-img h-40 flex-2"></div>
      <div className="project-desc bg-bg-secondary flex-1 rounded-b-2xl px-4 py-3">
        <span className="project-desc-header flex justify-between my-2">
          <h1>{project.title}</h1>
          {project.featured && (
            <p className="text-[12px] px-4 flex items-center justify-center border border-accent-light bg-bg-card text-text-accent rounded-2xl">
              Featured
            </p>
          )}
        </span>
        <p className="text-[12px] text-text-secondary">{project.description}</p>
        {project.tags.map((tag, index) => (
          <span
            className="capsule inline-block bg-bg-primary mr-2 my-3 text-text-secondary text-xs px-2 py-0.5 rounded border border-border-accent"
            key={index}
          >
            {tag}
          </span>
        ))}
        <div className="links flex gap-2">
          <a
            className="text-xs text-text-accent border border-border-accent px-2 py-1 rounded-md hover:bg-bg-card transition-all"
            href={project.liveUrl}
            target="_blank"
          >
            Live Demo ↗
          </a>
          <a
            className="text-xs text-text-accent border border-border-accent px-2 py-1 rounded-md hover:bg-bg-card transition-all"
            href={project.githubUrl}
            target="_blank"
          >
            Github ↗
          </a>
        </div>
      </div>
    </div>
  );
}
