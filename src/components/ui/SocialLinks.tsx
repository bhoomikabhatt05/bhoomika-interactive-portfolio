import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
  showEmail?: boolean;
}

export default function SocialLinks({
  className = "",
  iconSize = 16,
  showEmail = false,
}: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={siteConfig.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="p-1.5 text-text-secondary hover:text-nebula-lilac hover:bg-white/[0.05] rounded-lg transition-all"
        aria-label="GitHub Profile"
      >
        <GithubIcon size={iconSize} />
      </a>
      <a
        href={siteConfig.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="p-1.5 text-text-secondary hover:text-nebula-lilac hover:bg-white/[0.05] rounded-lg transition-all"
        aria-label="LinkedIn Profile"
      >
        <LinkedinIcon size={iconSize} />
      </a>
      {showEmail && (
        <a
          href={`mailto:${siteConfig.email}`}
          className="p-1.5 text-text-secondary hover:text-nebula-lilac hover:bg-white/[0.05] rounded-lg transition-all"
          aria-label="Send Email"
        >
          <Mail size={iconSize} />
        </a>
      )}
    </div>
  );
}
