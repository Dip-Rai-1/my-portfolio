import { useEffect, useState } from "react";

const links = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function NavBar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-bg-primary/85 backdrop-blur border-b border-border-default">
      <div className="flex justify-between items-center px-6 md:px-10 py-4">
        <a href="#" className="text-text-primary text-lg flex items-center">
          <span className="h-2 w-2 bg-accent-light inline-block rounded-full mr-2"></span>
          Dip Rai
        </a>
        <nav className="navbar hidden md:block" aria-label="Main">
          <ul className="flex text-base">
            {links.map((l) => (
              <li className="mx-2" key={l.id}>
                <a
                  className={`transition-colors hover:text-text-primary ${
                    active === l.id ? "text-text-primary" : "text-text-secondary"
                  }`}
                  href={`#${l.id}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#contact"
          className="px-4 py-1 text-text-accent text-[13px] border border-accent-primary rounded-full hover:bg-accent-primary hover:text-white transition-colors"
        >
          <span className="inline-block h-1.5 w-1.5 bg-green rounded-full mr-2"></span>
          Available For Work
        </a>
      </div>
      {/* mobile links */}
      <nav className="md:hidden px-6 pb-3 -mt-1" aria-label="Main mobile">
        <ul className="flex gap-4 text-sm overflow-x-auto">
          {links.map((l) => (
            <li key={l.id}>
              <a
                className={active === l.id ? "text-text-primary" : "text-text-secondary"}
                href={`#${l.id}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
