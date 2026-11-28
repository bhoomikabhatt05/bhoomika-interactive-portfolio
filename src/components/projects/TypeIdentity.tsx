import { ProjectData } from "@/data/projects";

interface TypeIdentityProps {
  project: ProjectData;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
}

/*
 * Typographic product identity used only when a project has neither a supplied
 * logo nor real screenshots. It uses the same sans-serif project-title style
 * found elsewhere on the site.
 */
export default function TypeIdentity({
  project,
  align = "left",
  className = "",
  as: Heading = "h3",
}: TypeIdentityProps) {
  const aligned = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div
      role="img"
      aria-label={`${project.title} — product identity`}
      className={`flex flex-col ${aligned} ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-nebula-lilac/50" aria-hidden="true" />
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-text-tertiary">
          {project.statusLabel}
        </span>
      </div>

      <Heading className="mt-6 text-4xl font-semibold tracking-[-0.03em] leading-[1.02] text-text-primary sm:text-5xl">
        {project.title}
      </Heading>

      <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
        {project.technologies.map((tech) => (
          <span key={tech} className="font-mono text-[11px] tracking-[0.18em] uppercase text-text-tertiary">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}