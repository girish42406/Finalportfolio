import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/projects";
import { copy } from "../data/siteContent";
import { GhostButton } from "./Buttons";
import { Placeholder } from "./Placeholder";

function ProjectImage({ src, className = "" }: { src?: string; className?: string }) {
  const [unavailable, setUnavailable] = useState(false);

  if (!src || unavailable) {
    return <Placeholder label={copy.projectImagePlaceholder} className={className} />;
  }

  return (
    <img
      src={src}
      alt=""
      className={className}
      onError={() => setUnavailable(true)}
    />
  );
}

function ProjectMedia({ project }: { project: Project }) {
  return (
    <div className="project-media">
      <div className="project-media-stack">
        {[0, 1].map((index) => (
          <ProjectImage key={index} src={project.images[index]} />
        ))}
      </div>
      <ProjectImage src={project.images[2]} className="project-media-tall" />
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  total,
}: {
  project?: Project;
  index: number;
  total: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, targetScale],
  );

  return (
    <div ref={container} className="project-card-wrap">
      <motion.article
        className="project-card"
        style={{ scale, top: `calc(var(--sticky-top) + ${index * 28}px)` }}
      >
        {project ? (
          <>
            <div className="project-card-top">
              <div className="project-title-block">
                <div className="project-kicker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{project.category}</span>
                </div>
                <h3>{project.name}</h3>
              </div>
              <div className="project-actions">
                <GhostButton href={project.github}>{copy.githubLabel}</GhostButton>
                <GhostButton href={project.demo}>{copy.demoLabel}</GhostButton>
              </div>
            </div>
            <div className="project-card-content">
              <div className="project-details">
                <p>{project.description}</p>
                {project.note && <span className="project-note">{project.note}</span>}
                <div className="tech-list" aria-label="Technologies">
                  {project.tech.map((item) => (
                    <span className="tech-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <ProjectMedia project={project} />
            </div>
          </>
        ) : (
          <div className="more-projects">
            <span className="more-projects-mark" aria-hidden="true">
              <ArrowUpRight size={24} />
            </span>
            <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
            <h3>{copy.moreProjects}</h3>
            <p>{copy.missingLink}</p>
          </div>
        )}
      </motion.article>
    </div>
  );
}
