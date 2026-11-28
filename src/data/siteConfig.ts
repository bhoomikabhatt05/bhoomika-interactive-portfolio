export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  headline: string;
  introDiscipline: string;
  discipline: string;
  subDiscipline: string;
  tagline: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  coverLetterUrl: string;
  location: string;
  university: string;
  copyrightYear: number;
  navLinks: NavLink[];
}

export const siteConfig: SiteConfig = {
  name: "Bhoomika Bhatt",
  title: "Computer Science Engineer",
  headline: "Building thoughtful, reliable software for real-world problems.",
  introDiscipline:
    "Computer Science Engineer | iOS Development | Software Engineering | UI/UX Design",
  discipline: "iOS Development · Software Engineering · UI/UX · Product Design",
  subDiscipline: "iOS Development · Software Engineering · Application Development",
  tagline: "Building thoughtful, reliable software for real-world problems.",
  email: "bbhatt0502@gmail.com",
  githubUrl: "https://github.com/bhoomikabhatt05",
  linkedinUrl: "https://www.linkedin.com/in/bhoomika-bhatt/",
  resumeUrl: "/assets/documents/resume.pdf",
  coverLetterUrl: "/cover-letter.pdf",
  location: "Dehradun, Uttarakhand, India",
  university: "Graphic Era University, Dehradun",
  copyrightYear: new Date().getFullYear(),
  navLinks: [
    { label: "ABOUT", href: "/#about" },
    { label: "WORK", href: "/#projects" },
    { label: "EXPERIENCE", href: "/#experience" },
    { label: "SKILLS", href: "/#skills" },
    { label: "CONTACT", href: "/#contact" },
  ],
};
