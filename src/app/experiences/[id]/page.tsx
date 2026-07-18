import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getExperienceById, experiences } from "@/data/experiences";
import ExperienceDetail from "@/components/ExperienceDetail";

// Pre-render every experience detail page at build time.
export function generateStaticParams() {
  return experiences.map((experience) => ({ id: experience.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const experience = getExperienceById(id);
  if (!experience) return { title: "Experience not found — Wanderlust" };
  return {
    title: `${experience.title} — Wanderlust`,
    description: experience.description,
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const experience = getExperienceById(id);

  if (!experience) {
    notFound();
  }

  return <ExperienceDetail experience={experience} />;
}
