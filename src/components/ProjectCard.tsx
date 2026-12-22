import type { Project } from "../data/projects";
import { BulletList } from "./BulletList";
import { Icon, type IconName } from "./Icon";
import { ProjectImage } from "./ProjectImage";
import { Reveal } from "./Reveal";

/** Full-width card used for the two main projects. */
export function LargeProjectCard({ project, flipped }: { project: Project; flipped: boolean }) {
  return (
    <Reveal>
      <article className="group grid overflow-hidden rounded-2xl bg-surface lg:grid-cols-12">
        <div className={`overflow-hidden lg:col-span-7 ${flipped ? "lg:order-last" : ""}`}>
          <Screenshot project={project} sizes="(min-width: 1280px) 42rem, (min-width: 1024px) 58vw, 92vw" />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <h3 className="text-3xl font-bold tracking-[-0.02em]">{project.name}</h3>
          <p className="mt-3 text-muted">{project.summary}</p>
          {project.features && <BulletList items={project.features} />}
          <Technologies items={project.technologies} />
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}

/** Standard card used in the grids. */
export function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <Reveal className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface">
        <div className="overflow-hidden">
          <Screenshot project={project} sizes={sizes} />
        </div>
        <div className="flex grow flex-col p-6 sm:p-7">
          <h3 className="text-2xl font-bold tracking-[-0.02em]">{project.name}</h3>
          <p className="mt-2 text-muted">{project.summary}</p>
          {project.contribution && (
            <p className="mt-4 border-l-2 border-accent pl-4 text-[0.9375rem]">
              {project.contribution}
            </p>
          )}
          <div className="mt-auto">
            <Technologies items={project.technologies} />
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Screenshot({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <ProjectImage
      image={project.image}
      alt={project.imageAlt}
      sizes={sizes}
      className="block aspect-[8/5] h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
    />
  );
}

function Technologies({ items }: { items: string[] }) {
  return (
    <ul
      aria-label="Technologies"
      className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-[#a5b4fc]"
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.demo && !project.source) {
    return (
      <p className="mt-4 flex min-h-11 items-center text-[0.9375rem] text-muted">
        Live demo and source code coming soon
      </p>
    );
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem]">
      <ProjectLink href={project.demo} icon="external" label="Live Demo" project={project.name} />
      <ProjectLink href={project.source} icon="github" label="Source Code" project={project.name} />
    </div>
  );
}

interface ProjectLinkProps {
  href: string | null;
  icon: IconName;
  label: string;
  project: string;
}

function ProjectLink({ href, icon, label, project }: ProjectLinkProps) {
  if (!href) return <span className="text-muted">{label === "Live Demo" ? "Live demo" : "Source code"} coming soon</span>;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label}: ${project}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 font-semibold transition-colors hover:border-accent hover:text-accent"
    >
      <Icon name={icon} className="size-[1.125rem]" />
      {label}
    </a>
  );
}
