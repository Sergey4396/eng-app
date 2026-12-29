import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonView from "@/components/course/CourseLessonView";
import { B2B_LESSONS, getB2BLesson } from "@/content/b2bLessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(B2B_LESSONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getB2BLesson(slug);
  if (!lesson) {
    return {};
  }
  return {
    title: `${lesson.title} — Английский B2.2 — English App`,
    description: lesson.subtitle,
  };
}

export default async function B2BLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getB2BLesson(slug);
  if (!lesson) {
    notFound();
  }
  return <CourseLessonView courseId="b2b" slug={lesson.slug} />;
}
