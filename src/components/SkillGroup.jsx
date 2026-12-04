export default function SkillGroup({ group, items }) {
  return (
    <div className="bg-bg-secondary border border-border-default rounded-2xl px-5 py-5">
      <h3 className="text-text-accent text-sm mb-4">{group}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="text-xs py-1 px-2.5 rounded-full border border-border-accent bg-bg-card text-text-secondary"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
