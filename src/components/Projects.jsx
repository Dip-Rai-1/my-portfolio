import ProjectCard from "./ProjectCard";
import { projects } from "../data/project";

export default function Projects() {
  return (
    <div className="projects px-10 py-8">
      <div className="projects-header flex items-center gap-2">
        <p className="text-[12px] px-3 py-0.5 border border-border-accent rounded-full text-text-accent">
          Work
        </p>
        <h1 className="text-2xl">Projects</h1>
      </div>
      <div className="ProjectCards grid grid-cols-3 gap-3 mt-10">
        {projects.map((project, index) => (
          <ProjectCard project={project} key={index} />
        ))}
      </div>
    </div>
  );
}
