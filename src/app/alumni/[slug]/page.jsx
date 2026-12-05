import { notFound } from "next/navigation";
import AlumniProfile from "@/components/alumni/AlumniProfile";
import { alumniList, getAlumniBySlug } from "@/data/alumni";

export function generateStaticParams() {
  return alumniList.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getAlumniBySlug(slug);
  return { title: a ? `${a.name} · Alumni | SEIZE DA FLAQ` : "Alumni not found" };
}

export default async function AlumniPage({ params }) {
  const { slug } = await params;
  const alumnus = getAlumniBySlug(slug);
  if (!alumnus) notFound();

  return <AlumniProfile alumnus={alumnus} />;
}