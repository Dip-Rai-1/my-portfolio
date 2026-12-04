import { about } from "../data/about";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="about px-6 md:px-10 py-8">
      <div className="flex items-center gap-2">
        <p className="section-label">Hello</p>
        <h2 className="text-2xl">About me</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10">
        <Reveal className="space-y-4 text-text-secondary leading-relaxed">
          {about.intro.map((para) => (
            <p key={para}>{para}</p>
          ))}

          {about.timeline.length > 0 && (
            <ol className="mt-6 border-l border-border-accent pl-5 space-y-4">
              {about.timeline.map((t) => (
                <li key={t.title} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full bg-accent-light"></span>
                  <p className="text-xs text-text-accent">{t.period}</p>
                  <p className="text-text-primary">{t.title}</p>
                  <p className="text-sm">{t.place}</p>
                </li>
              ))}
            </ol>
          )}
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {about.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 80}>
              <div className="h-full bg-bg-secondary border border-border-default rounded-2xl px-5 py-5 hover:border-accent-primary transition-colors">
                <span className="text-2xl" aria-hidden="true">{h.icon}</span>
                <h3 className="mt-3 text-sm text-text-primary">{h.title}</h3>
                <p className="mt-1 text-[13px] text-text-secondary">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
