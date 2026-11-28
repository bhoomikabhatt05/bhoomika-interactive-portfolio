export interface ExperienceItem {
  company: string;
  role: string;
  location: string | null;
  period: string;
  description: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "INFOSYS LIMITED, MYSURU",
    role: "iOS Developer Intern",
    location: "Mysuru, India",
    period: "June 2026 – July 2026",
    description: [
      "Developed a role-based Fleet Management System using SwiftUI, MVVM, Supabase, and Agile Scrum practices.",
      "Collaborated in Scrum sprints using Jira to implement geofencing, real-time tracking, and maintenance management features.",
    ],
  },
  {
    company: "iOS DEVELOPMENT CENTRE — APPLE & INFOSYS",
    role: "iOS Developer Trainee",
    location: null,
    period: "Aug 2025 – May 2026",
    description: [
      "Selected among 100 students from more than 1,100 applicants for an intensive iOS application development and product innovation program.",
      "Developed an offline-first inventory and billing application for small retailers using Swift and Core ML.",
    ],
  },
];
