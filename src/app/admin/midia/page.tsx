import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaStudio } from "@/components/media-studio";
import { projects } from "@/content/site";
import "./midia.css";

export const metadata: Metadata = {
  title: "Mídia dos projetos · Admin local",
  robots: { index: false, follow: false },
};

export default function MediaPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const catalog = projects.filter((project) => project.selected).map(({ slug, title }) => ({ slug, title }));
  return <main className="page-shell media-admin">
    <p className="eyebrow">ADMIN LOCAL · MÍDIA</p>
    <h1>Roteiro, voz e vídeo.</h1>
    <p>Escreva o roteiro, grave a narração lendo na tela e junte com a gravação do app. Nada daqui é publicado.</p>
    <MediaStudio catalog={catalog} />
  </main>;
}
