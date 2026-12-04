import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects } from "../data/projects";

export default function Projects() {
  const featured = projects.find((p) => p.featured);

  return (
    <section id="projects" className="projects px-6 md:px-10 py-8">
      <div className="projects-header flex items-center gap-2">
        <p className="section-label">Work</p>
        <h2 className="text-2xl">Projects</h2>
      </div>

      {featured?.caseStudy && (
        <Reveal className="mt-10">
          <div className="bg-bg-secondary border border-accent-primary/60 rounded-2xl px-6 md:px-8 py-6">
            <p className="text-xs text-text-accent">Featured case study</p>
            <h3 className="text-xl mt-1">{featured.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5 text-sm">
              {featured.caseStudy.map((c) => (
                <div key={c.label}>
                  <p className="text-accent-light text-xs uppercase tracking-wide">{c.label}</p>
                  <p className="mt-1 text-text-secondary">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-6">
              {featured.liveUrl && (
                <a className="btn-primary text-sm" href={featured.liveUrl} target="_blank" rel="noopener noreferrer">
                  Try it live ↗
                </a>
              )}
              <a className="btn-outline text-sm" href={featured.githubUrl} target="_blank" rel="noopener noreferrer">
                View code ↗
              </a>
            </div>
          </div>
        </Reveal>
      )}

      <div className="ProjectCards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
