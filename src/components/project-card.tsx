import Link from "next/link";
import type { Project } from "@/content/site";
import { ProjectCover } from "@/components/project-cover";
import { demos } from "@/content/demos";
import { banners, logos } from "@/content/capas";

export function ProjectCard({ project }: { project: Project; index: number }) {
  const hasDemo = Boolean(demos[project.slug]);

  return (
    <article className="project-card">
      <Link className="project-card__link" href={`/projetos/${project.slug}`}>
        <div className="project-card__visual project-card__visual--cover" aria-hidden="true">
          <ProjectCover
            title={project.title}
            video={hasDemo ? `/demos/${project.slug}/clip.mp4` : undefined}
            banner={hasDemo ? `/demos/${project.slug}/poster.webp` : banners.has(project.slug) ? `/banners/${project.slug}.webp` : undefined}
            logo={logos.has(project.slug) ? `/logos/${project.slug}.png` : undefined}
          />
        </div>
        <div className="project-card__meta"><span>{project.eyebrow}</span><span>{project.published ? project.scope : "Rascunho para revisão"}</span></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tag-list" aria-label="Tecnologias">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Link>
    </article>
  );
}
