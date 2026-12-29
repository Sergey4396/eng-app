import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonView from "@/components/course/CourseLessonView";
import { B2A_LESSONS, getB2ALesson } from "@/content/b2aLessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(B2A_LESSONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getB2ALesson(slug);
  if (!lesson) {
    return {};
  }
  return {
    title: `${lesson.title} — Английский B2.1 — English App`,
    description: lesson.subtitle,
  };
}

export default async function B2ALessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getB2ALesson(slug);
  if (!lesson) {
    notFound();
  }
  return <CourseLessonView courseId="b2a" slug={lesson.slug} />;
}
