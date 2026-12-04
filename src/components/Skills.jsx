import SkillGroup from "./SkillGroup";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="skills px-6 md:px-10 py-8">
      <div className="flex items-center gap-2">
        <p className="section-label">Toolbox</p>
        <h2 className="text-2xl">Skills</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-10">
        {skills.map((s) => (
          <SkillGroup key={s.group} group={s.group} items={s.items} />
        ))}
      </div>
    </section>
  );
}
