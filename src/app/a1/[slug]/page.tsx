import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseGroupView from "@/components/course/CourseGroupView";
import { A1_GROUPS, getA1Group } from "@/content/a1";
import { getCourse } from "@/lib/courses";

export const dynamicParams = false;

export function generateStaticParams() {
  return A1_GROUPS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getA1Group(slug);
  if (!group) {
    return {};
  }
  return {
    title: `${group.title} — Английский A1 — English App`,
    description: `${group.description} Чек-лист темы «${group.title}» уровня A1.`,
  };
}

export default async function A1GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getA1Group(slug);
  if (!group) {
    notFound();
  }
  return <CourseGroupView course={getCourse("a1")} slug={group.slug} />;
}
