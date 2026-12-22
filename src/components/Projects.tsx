import { useState } from "react";
import { projects } from "../data/projects";
import { Icon } from "./Icon";
import { LargeProjectCard, ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./Section";

const large = projects.filter((project) => project.tier === "large");
const standard = projects.filter((project) => project.tier === "standard");
const more = projects.filter((project) => project.tier === "more");

export function Projects() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 md:py-28">
      <div className="shell">
        <Reveal className="mb-12 max-w-2xl">
          <SectionTitle id="projects-title">Projects</SectionTitle>
          <p className="mt-4 text-lg text-muted">
            Work from my front-end training, from plain JavaScript to full React applications. The
            screenshots show the real projects, some with sample data.
          </p>
        </Reveal>

        <div className="space-y-6 lg:space-y-8">
          {large.map((project, index) => (
            <LargeProjectCard key={project.id} project={project} flipped={index % 2 === 1} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:mt-8 lg:gap-8">
          {standard.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              sizes="(min-width: 1280px) 35rem, (min-width: 768px) 46vw, 92vw"
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="more-projects"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-line px-6 font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            {showAll ? "Show Fewer Projects" : "View All Projects"}
            <Icon
              name="chevron"
              className={`size-5 transition-transform ${showAll ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        <div id="more-projects" hidden={!showAll} className="expand mt-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {more.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                sizes="(min-width: 1280px) 23rem, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
