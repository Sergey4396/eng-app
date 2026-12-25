import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseGroupView from "@/components/course/CourseGroupView";
import { A2_GROUPS, getA2Group } from "@/content/a2";

export const dynamicParams = false;

export function generateStaticParams() {
  return A2_GROUPS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getA2Group(slug);
  if (!group) {
    return {};
  }
  return {
    title: `${group.title} — Английский A2 — English App`,
    description: `${group.description} Чек-лист темы «${group.title}» уровня A2.`,
  };
}

export default async function A2GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getA2Group(slug);
  if (!group) {
    notFound();
  }
  return <CourseGroupView courseId="a2" slug={group.slug} />;
}
