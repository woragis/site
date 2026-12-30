import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jezreel.dev";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = absoluteUrl(path);
  // openGraph de página substitui o do layout: sem isto a imagem padrão se perde.
  const images = [absoluteUrl("/opengraph-image")];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Jezreel de Andrade — Portfólio", locale: "pt_BR", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
