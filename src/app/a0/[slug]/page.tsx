import type { Metadata } from "next";
import { notFound } from "next/navigation";
import A0GroupView from "@/components/A0GroupView";
import { A0_GROUPS, getA0Group } from "@/content/a0";

export const dynamicParams = false;

export function generateStaticParams() {
  return A0_GROUPS.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const group = getA0Group(slug);
  if (!group) {
    return {};
  }
  return {
    title: `${group.title} — Английский с нуля (A0) — English App`,
    description: `${group.description} Чек-лист темы «${group.title}» уровня A0.`,
  };
}

export default async function A0GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = getA0Group(slug);
  if (!group) {
    notFound();
  }
  return <A0GroupView slug={group.slug} />;
}
