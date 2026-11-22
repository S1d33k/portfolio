import { useMemo, useState } from "react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/motion/Reveal";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectFilters, {
  type ProjectFilter,
} from "../components/projects/ProjectFilters";
import { projects } from "../data/projects";

export function meta() {
  return [
    {
      title: "Projects — Abubakar Sadiq",
    },
    {
      name: "description",
      content:
        "Selected software engineering, automation, and security projects by Abubakar Sadiq.",
    },
  ];
}

export default function Projects() {
  const [filter, setFilter] =
    useState<ProjectFilter>("All");

  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === filter
    );
  }, [filter]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-zinc-800/70 py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Projects"
              title="Systems I've built."
              description="A collection of engineering work across full-stack development, automation, and security."
            />
          </Reveal>

          <Reveal delay={1}>
            <div className="mt-10">
              <ProjectFilters
                active={filter}
                onChange={setFilter}
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Projects */}
      <section className="py-20 sm:py-28">
        <Container>
          {filteredProjects.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {filteredProjects.map((project, index) => (
                <Reveal
                  key={project.slug}
                  delay={
                    (index % 3) as 0 | 1 | 2
                  }
                >
                  <ProjectCard
                    project={project}
                    featured={index === 0}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-zinc-800 bg-[#111113] p-12 text-center">
              <p className="text-sm text-zinc-600">
                No projects found in this category.
              </p>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}