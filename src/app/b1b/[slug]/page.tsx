import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseGroupView from "@/components/course/CourseGroupView";
import { B1B_GROUPS, getB1BGroup } from "@/content/b1b";

export const dynamicParams = false;

export function generateStaticParams() {
  return B1B_GROUPS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getB1BGroup(slug);
  if (!group) {
    return {};
  }
  return {
    title: `${group.title} — Английский B1.2 — English App`,
    description: `${group.description} Чек-лист темы «${group.title}» уровня B1.2.`,
  };
}

export default async function B1BGroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getB1BGroup(slug);
  if (!group) {
    notFound();
  }
  return <CourseGroupView courseId="b1b" slug={group.slug} />;
}
