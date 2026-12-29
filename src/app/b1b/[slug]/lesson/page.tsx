import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonView from "@/components/course/CourseLessonView";
import { B1B_LESSONS, getB1BLesson } from "@/content/b1bLessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(B1B_LESSONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getB1BLesson(slug);
  if (!lesson) {
    return {};
  }
  return {
    title: `${lesson.title} — Английский B1.2 — English App`,
    description: lesson.subtitle,
  };
}

export default async function B1BLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getB1BLesson(slug);
  if (!lesson) {
    notFound();
  }
  return <CourseLessonView courseId="b1b" slug={lesson.slug} />;
}
