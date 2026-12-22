import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonView from "@/components/course/CourseLessonView";
import { A1_LESSONS, getA1Lesson } from "@/content/a1Lessons";
import { getCourse } from "@/lib/courses";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(A1_LESSONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getA1Lesson(slug);
  if (!lesson) {
    return {};
  }
  return {
    title: `${lesson.title} — Английский A1 — English App`,
    description: lesson.subtitle,
  };
}

export default async function A1LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getA1Lesson(slug);
  if (!lesson) {
    notFound();
  }
  return <CourseLessonView course={getCourse("a1")} slug={lesson.slug} />;
}
