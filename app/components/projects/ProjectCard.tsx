import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "../../data/projects";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({
  project,
  featured = false,
}: ProjectCardProps) {
  return (
    <article
      className={`
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-zinc-800
        bg-[#111113]
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-zinc-700
        ${
          featured
            ? "lg:col-span-2"
            : ""
        }
      `}
    >
      <div className="relative z-10 p-7 sm:p-8">
        <div className="flex items-start justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-indigo-400">
                {project.category}
              </span>

              <span className="h-1 w-1 rounded-full bg-zinc-700" />

              <span className="font-mono text-[9px] text-zinc-700">
                {project.year}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
              {project.title}
            </h3>
          </div>

          <span className="shrink-0 rounded-full border border-zinc-800 px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider text-zinc-600">
            {project.status}
          </span>
        </div>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-500">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="font-mono text-[9px] uppercase tracking-wider text-zinc-600"
            >
              {technology}
            </span>
          ))}
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="group/link mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 transition hover:text-zinc-100"
        >
          View case study

          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </Link>
      </div>

      {/* Decorative grid */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(circle at center, black, transparent 75%)",
        }}
      />

      <div className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-indigo-500/5 blur-3xl transition duration-500 group-hover:bg-indigo-500/10" />
    </article>
  );
}