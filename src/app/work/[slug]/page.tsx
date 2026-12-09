import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/data/saltData";
import { CaseStudyClient } from "@/components/work/CaseStudyClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = CASE_STUDIES.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const idx = CASE_STUDIES.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = CASE_STUDIES[idx];
  const nextProject = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return <CaseStudyClient project={project} nextProject={nextProject} />;
}
