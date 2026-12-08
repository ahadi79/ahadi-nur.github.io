import { Section } from "@/components/ui/Section";
import type { Project } from "@/types/content";
import { ProjectCard } from "./projects/ProjectCard";
import { SeeMoreList } from "./projects/SeeMoreList";

export function Projects({ projects }: { projects: readonly Project[] }) {
  return (
    <Section
      id="projects"
      title="My Projects"
      subtitle="Analysis, documentation and decision models, with a full case study behind each one"
    >
      <SeeMoreList
        initialCount={4}
        className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </SeeMoreList>
    </Section>
  );
}
