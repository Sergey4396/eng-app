import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseGroupView from "@/components/course/CourseGroupView";
import { B2A_GROUPS, getB2AGroup } from "@/content/b2a";

export const dynamicParams = false;

export function generateStaticParams() {
  return B2A_GROUPS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getB2AGroup(slug);
  if (!group) {
    return {};
  }
  return {
    title: `${group.title} — Английский B2.1 — English App`,
    description: `${group.description} Чек-лист темы «${group.title}» уровня B2.1.`,
  };
}

export default async function B2AGroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getB2AGroup(slug);
  if (!group) {
    notFound();
  }
  return <CourseGroupView courseId="b2a" slug={group.slug} />;
}
