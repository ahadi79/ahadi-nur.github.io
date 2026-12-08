import { Card } from "@/components/ui/Card";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { StatChips } from "@/components/ui/StatChip";
import { TagList } from "@/components/ui/TagPill";
import type { Project } from "@/types/content";
import { CaseStudyBody } from "./CaseStudyBody";
import { CaseStudyModal } from "./CaseStudyModal";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectTitle } from "./ProjectTitle";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal as="article" className="h-full">
      <Card interactive className="flex h-full flex-col gap-4 overflow-hidden p-4 sm:p-5">
        <Lightbox
          image={project.image}
          alt={project.imageAlt}
          title={project.title}
          sizes="(min-width: 1280px) 260px, (min-width: 640px) 50vw, 100vw"
          imageClassName="aspect-video object-cover"
          className="border border-card-border shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]"
        />
        <div className="flex flex-1 flex-col gap-3">
          <h3 className="text-xl leading-tight font-bold">
            <ProjectTitle title={project.title} highlight={project.highlight} />
          </h3>
          <p className="line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-text-secondary">
            {project.summary}
          </p>
          <TagList tags={[project.tool]} label="Tools" />
          <StatChips stats={project.stats} />
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <CaseStudyModal slug={project.slug} title={project.title} tool={project.tool}>
            <CaseStudyBody project={project} />
          </CaseStudyModal>
          <ProjectLinks links={project.links} />
        </div>
      </Card>
    </Reveal>
  );
}
