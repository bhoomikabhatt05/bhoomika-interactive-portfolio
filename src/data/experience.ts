export interface ExperienceItem {
  company: string;
  role: string;
  location: string | null;
  period: string;
  description: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "INFOSYS LIMITED",
    role: "iOS Developer Intern",
    location: "Mysuru",
    period: "June 2026 – Present",
    description: [
      "Developed a role-based Fleet Management System using SwiftUI, MVVM, Supabase, and Agile Scrum practices, supporting fleet operations, driver management, trip monitoring, and real-time fleet visibility.",
      "Collaborated in Scrum sprints using Jira to implement geofencing, real-time tracking, and maintenance management features.",
    ],
  },
  {
    company: "APPLE & INFOSYS DEVELOPMENT CENTRE",
    role: "iOS Development Program",
    location: null,
    period: "August 2025 – Present",
    description: [
      "Selected among 100 students from more than 1,100 applicants for an intensive iOS application development and product innovation program.",
      "Developed an offline-first inventory and billing application for small retailers using Swift and Core ML.",
    ],
  },
];
