import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { PROJECTS } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ id }) => ({ slug: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find(({ id }) => id === slug);
  return { title: project?.title, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex(({ id }) => id === slug);
  if (index < 0) notFound();
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="hero">
      <h1 className="big small">{project.title} <span>{project.category}</span></h1>
      <p className="intro">{project.summary}</p>
      <div className="actions">
        {project.live && <a href={project.live} target="_blank" rel="noopener">Open the app<FiArrowUpRight aria-hidden /></a>}
        <a href={project.github} target="_blank" rel="noopener">See the code<FiArrowUpRight aria-hidden /></a>
      </div>
      {project.shots.map(({ src, width, height, alt, caption }, i) => (
        <figure key={src}>
          <Image src={src} width={width} height={height} alt={alt} sizes="(max-width: 56rem) 92vw, 44rem" preload={i === 0} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      ))}
      <h2>What it does</h2>
      <ul className="points">{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
      <h2>Built with</h2>
      <p className="stack">{project.stack.join(", ")}</p>
      <Link className="row next" href={`/projects/${next.id}`}><p>Next project</p><h3>{next.title}</h3><FiArrowUpRight className="go" aria-hidden /></Link>
    </article>
  );
}
