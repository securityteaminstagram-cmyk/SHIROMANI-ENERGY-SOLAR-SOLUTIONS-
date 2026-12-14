import { useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES, type Project } from "@/data/site";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import { PinIcon, SparkIcon } from "./Icons";

type Category = (typeof PROJECT_CATEGORIES)[number];

export function Projects() {
  const [filter, setFilter] = useState<Category>("All");

  const visible = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Our Projects"
            title={
              <>
                Solar Installations Across <span className="text-gradient">Every Scale</span>
              </>
            }
            description="Explore the range of systems we design and deliver — from compact home rooftops to expansive industrial plants."
          />
        </Reveal>

        {/* Filters */}
        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300",
                    isActive
                      ? "bg-forest-700 text-white shadow-soft"
                      : "border border-ink-200 bg-white text-ink-600 hover:border-forest-300 hover:text-forest-700"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Demo notice */}
        <Reveal>
          <div className="mt-10 flex flex-col items-start gap-3 rounded-3xl border border-solar-300/50 bg-solar-100/50 p-5 sm:flex-row sm:items-center sm:gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-solar-400/25 text-solar-700">
              <SparkIcon className="h-5 w-5" />
            </span>
            <p className="text-[0.82rem] leading-relaxed text-ink-700">
              <strong className="text-forest-900">Sample gallery:</strong> The images and
              project details shown here are illustrative placeholders, not verified
              completed installations. We are happy to share real project references and
              site visits on request.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={(index % 3) * 90}>
      <article className="group relative h-full overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-xl">
        <div className="relative h-60 overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} — ${project.category} solar installation (sample)`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent opacity-90" />

          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-forest-800 backdrop-blur">
            {project.category}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-forest-950/70 px-3 py-1 text-[0.68rem] font-bold text-solar-300 backdrop-blur">
            {project.size}
          </span>

          <div className="absolute inset-x-4 bottom-4">
            <h3 className="text-lg font-bold leading-tight text-white">{project.title}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.75rem] text-forest-100/85">
              <span className="inline-flex items-center gap-1.5">
                <PinIcon className="h-3.5 w-3.5" />
                {project.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-solar-400" />
                {project.type}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-5">
          <span className="text-[0.78rem] font-medium text-ink-500">
            Illustrative sample project
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest-50 text-forest-700 transition-transform duration-300 group-hover:translate-x-1">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </article>
    </Reveal>
  );
}
