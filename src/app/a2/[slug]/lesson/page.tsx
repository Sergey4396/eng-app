import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonView from "@/components/course/CourseLessonView";
import { A2_LESSONS, getA2Lesson } from "@/content/a2Lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(A2_LESSONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getA2Lesson(slug);
  if (!lesson) {
    return {};
  }
  return {
    title: `${lesson.title} — Английский A2 — English App`,
    description: lesson.subtitle,
  };
}

export default async function A2LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getA2Lesson(slug);
  if (!lesson) {
    notFound();
  }
  return <CourseLessonView courseId="a2" slug={lesson.slug} />;
}
