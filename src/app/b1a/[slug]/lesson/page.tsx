import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseLessonView from "@/components/course/CourseLessonView";
import { B1A_LESSONS, getB1ALesson } from "@/content/b1aLessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(B1A_LESSONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getB1ALesson(slug);
  if (!lesson) {
    return {};
  }
  return {
    title: `${lesson.title} — Английский B1.1 — English App`,
    description: lesson.subtitle,
  };
}

export default async function B1ALessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getB1ALesson(slug);
  if (!lesson) {
    notFound();
  }
  return <CourseLessonView courseId="b1a" slug={lesson.slug} />;
}
