import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectDetail from "@/components/ProjectDetail";

export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.filter((p) => p.public).map((project) => ({ slug: project.id }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug && p.public);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      type: "website",
    },
  };
}

export default async function DynamicProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug && p.public);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}