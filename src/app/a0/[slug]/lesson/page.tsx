import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonView from "@/components/course/CourseLessonView";
import { A0_LESSONS, getA0Lesson } from "@/content/a0Lessons";
import { getCourse } from "@/lib/courses";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(A0_LESSONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getA0Lesson(slug);
  if (!lesson) {
    return {};
  }
  return {
    title: `${lesson.title} — Английский с нуля (A0) — English App`,
    description: lesson.subtitle,
  };
}

export default async function A0LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getA0Lesson(slug);
  if (!lesson) {
    notFound();
  }
  return <CourseLessonView course={getCourse("a0")} slug={lesson.slug} />;
}
