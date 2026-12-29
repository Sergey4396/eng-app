import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseGroupView from "@/components/course/CourseGroupView";
import { B2B_GROUPS, getB2BGroup } from "@/content/b2b";

export const dynamicParams = false;

export function generateStaticParams() {
  return B2B_GROUPS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getB2BGroup(slug);
  if (!group) {
    return {};
  }
  return {
    title: `${group.title} — Английский B2.2 — English App`,
    description: `${group.description} Чек-лист темы «${group.title}» уровня B2.2.`,
  };
}

export default async function B2BGroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getB2BGroup(slug);
  if (!group) {
    notFound();
  }
  return <CourseGroupView courseId="b2b" slug={group.slug} />;
}
