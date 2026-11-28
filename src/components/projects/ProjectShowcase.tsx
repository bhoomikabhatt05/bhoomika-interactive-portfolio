import { ProjectData } from "@/data/projects";
import LogoIdentity from "@/components/projects/LogoIdentity";

interface ProjectShowcaseProps {
  project: ProjectData;
  className?: string;
  priority?: boolean;
}

/*
 * Landing-archive visual. Always a logo lockup — real logo image when the
 * project supplies one, otherwise a typographic mark. App screenshots never
 * appear here; they live only inside the case-study pages.
 */
export default function ProjectShowcase({
  project,
  className = "",
  priority = false,
}: ProjectShowcaseProps) {
  return (
    <LogoIdentity
      project={project}
      priority={priority}
      compact
      className={className}
    />
  );
}
