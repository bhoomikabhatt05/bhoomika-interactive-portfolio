import Image from "next/image";
import { ProjectData } from "@/data/projects";
import TypeIdentity from "@/components/projects/TypeIdentity";

interface LogoIdentityProps {
  project: ProjectData;
  className?: string;
  priority?: boolean;
  compact?: boolean;
}

/*
 * Product-logo presentation for the landing archive. Shows the supplied logo
 * image when available, otherwise a clean typographic mark in the same
 * sans-serif title style used across the site. Compact mode keeps the lockup
 * small since the neighbouring column already carries status and tech.
 * TypeIdentity remains only as a fallback outside the archive.
 */

/*
 * Actual product-logo presentation. The image itself carries the brand, so no
 * large replacement wordmark is rendered. TypeIdentity remains only as a
 * fallback when a project does not yet supply a logo.
 */
export default function LogoIdentity({
  project,
  className = "",
  priority = false,
  compact = false,
}: LogoIdentityProps) {
  if (!project.logo) {
    if (compact) {
      return (
        <div
          role="img"
          aria-label={`${project.title} — product mark`}
          className={`w-full ${className}`}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-nebula-lilac/50" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-text-tertiary">
              {project.statusLabel}
            </span>
          </div>

          <p className="mt-6 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.02] text-text-primary">
            {project.title}
          </p>
        </div>
      );
    }
    return <TypeIdentity project={project} className={className} />;
  }

  const shape =
    project.logoShape === "rounded" ? "rounded-[24%]" : "rounded-full";

  return (
    <div
      role="img"
      aria-label={project.logoAlt ?? `${project.title} logo`}
      className={`w-full ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-nebula-lilac/50" aria-hidden="true" />
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-text-tertiary">
          {project.statusLabel}
        </span>
      </div>

      <Image
        src={project.logo}
        alt=""
        width={640}
        height={640}
        priority={priority}
        sizes="(min-width: 1280px) 340px, (min-width: 640px) 300px, 240px"
        className={
          compact
            ? `mt-8 h-auto w-full max-w-[200px] bg-black sm:max-w-[240px] ${shape}`
            : `mt-8 h-auto w-full max-w-[240px] bg-black sm:max-w-[300px] xl:max-w-[340px] ${shape}`
        }
      />
    </div>
  );
}
