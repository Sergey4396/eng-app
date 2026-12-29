import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseGroupView from "@/components/course/CourseGroupView";
import { B1A_GROUPS, getB1AGroup } from "@/content/b1a";

export const dynamicParams = false;

export function generateStaticParams() {
  return B1A_GROUPS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getB1AGroup(slug);
  if (!group) {
    return {};
  }
  return {
    title: `${group.title} — Английский B1.1 — English App`,
    description: `${group.description} Чек-лист темы «${group.title}» уровня B1.1.`,
  };
}

export default async function B1AGroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getB1AGroup(slug);
  if (!group) {
    notFound();
  }
  return <CourseGroupView courseId="b1a" slug={group.slug} />;
}
