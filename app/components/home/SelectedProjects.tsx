import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";
import ProjectCard from "../projects/ProjectCard";
import { featuredProjects } from "../../data/projects";

export default function SelectedProjects() {
  return (
    <section className="border-t border-zinc-800/70 py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Selected Work"
              title="Projects that demonstrate how I think."
              description="Not just applications that work — systems designed around reliability, security, automation, and real-world constraints."
            />

            <Link
              to="/projects"
              className="group flex shrink-0 items-center gap-2 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 transition hover:text-zinc-100"
            >
              View all projects

              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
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
      </Container>
    </section>
  );
}