export interface SkillCategory {
  number: string;
  title: string;
  iconName: "smartphone" | "code" | "binary" | "database" | "palette" | "wrench";
  skills: string[];
}

export interface OrganizedSkillGroup {
  number: string;
  title: string;
  description: string;
  skills: string[];
}

export const organizedSkillGroups: OrganizedSkillGroup[] = [
  {
    number: "01",
    title: "Programming",
    description: "Languages used across native iOS, coursework, and backend/data tasks.",
    skills: ["Swift", "Java", "C++", "C", "Python", "JavaScript", "SQL"],
  },
  {
    number: "02",
    title: "iOS Development",
    description: "Primary engineering focus — building structured, offline-capable native Apple experiences.",
    skills: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Core ML",
      "MVC / MVVM Architecture",
      "Protocol-Oriented Programming",
    ],
  },
  {
    number: "03",
    title: "UI/UX and Design",
    description: "Product thinking, visual hierarchy, and accessible interaction design.",
    skills: [
      "UI/UX Design",
      "Responsive Interfaces",
      "Accessibility",
      "Interaction Design",
      "Product Thinking",
    ],
  },
  {
    number: "04",
    title: "Software Engineering",
    description: "Core engineering foundations, problem solving, and team delivery practices.",
    skills: [
      "Object-Oriented Programming",
      "Architecture Patterns",
      "Data Structures",
      "Algorithms",
      "Problem Solving",
      "APIs",
      "Database Systems",
      "Agile / Scrum",
    ],
  },
  {
    number: "05",
    title: "Tools and Technologies",
    description: "Development environments, collaboration workflows, and cloud/data platforms.",
    skills: [
      "Xcode",
      "Git",
      "Jira",
      "Supabase",
      "VS Code",
      "Google Cloud Platform",
    ],
  },
];

export const technicalCategories: SkillCategory[] = [
  {
    number: "01",
    title: "iOS DEVELOPMENT",
    iconName: "smartphone",
    skills: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Core ML",
      "MVC / MVVM Architecture",
      "Protocol-Oriented Programming",
    ],
  },
  {
    number: "02",
    title: "SOFTWARE ENGINEERING",
    iconName: "code",
    skills: [
      "Object-Oriented Programming",
      "Architecture Patterns",
      "Git",
      "Xcode",
      "Jira",
      "Agile / Scrum",
    ],
  },
  {
    number: "03",
    title: "DSA & PROBLEM SOLVING",
    iconName: "binary",
    skills: ["Data Structures", "Algorithms", "Problem Solving"],
  },
  {
    number: "04",
    title: "APIs & DATA",
    iconName: "database",
    skills: ["APIs", "SQL", "Supabase", "Database Systems"],
  },
  {
    number: "05",
    title: "UI/UX & PRODUCT",
    iconName: "palette",
    skills: [
      "UI/UX Design",
      "Responsive Interfaces",
      "Accessibility",
      "Interaction Design",
      "Product Thinking",
    ],
  },
];

export const programmingLanguages: string[] = [
  "Swift",
  "Java",
  "C++",
  "C",
  "Python",
  "JavaScript",
  "SQL",
];

export const secondaryTools: string[] = [
  "Xcode",
  "Git",
  "Jira",
  "Supabase",
  "VS Code",
  "Google Cloud Platform",
];
