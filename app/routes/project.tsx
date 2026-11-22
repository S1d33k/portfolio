import {
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { Link, useParams } from "react-router";
import Container from "../components/ui/Container";
import Reveal from "../components/motion/Reveal";
import { projects } from "../data/projects";

export function meta({
  params,
}: {
  params: { slug?: string };
}) {
  const project = projects.find(
    (item) => item.slug === params.slug
  );

  if (!project) {
    return [
      {
        title: "Project Not Found — Abubakar Sadiq",
      },
    ];
  }

  return [
    {
      title: `${project.title} — Abubakar Sadiq`,
    },
    {
      name: "description",
      content: project.description,
    },
  ];
}

export default function ProjectPage() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <section className="py-32">
        <Container>
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">
              404
            </p>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight">
              Project not found.
            </h1>

            <p className="mt-5 text-zinc-500">
              The project you're looking for doesn't exist
              or may have been moved.
            </p>

            <Link
              to="/projects"
              className="mt-8 inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to projects
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <article>
      {/* Hero */}
      <section className="border-b border-zinc-800/70 py-24 sm:py-32">
        <Container>
          <Reveal>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600 transition hover:text-zinc-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All projects
            </Link>

            <div className="mt-12 max-w-4xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  {project.category}
                </span>

                <span className="h-1 w-1 rounded-full bg-zinc-700" />

                <span className="font-mono text-[10px] text-zinc-600">
                  {project.year}
                </span>

                <span className="h-1 w-1 rounded-full bg-zinc-700" />

                <span className="font-mono text-[10px] text-zinc-600">
                  {project.status}
                </span>
              </div>

              <h1 className="mt-6 text-[clamp(3rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
                {project.title}
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-500">
                {project.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                {project.technologies.map(
                  (technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-zinc-800 bg-zinc-900/40 px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-zinc-500"
                    >
                      {technology}
                    </span>
                  )
                )}
              </div>

              {(project.github || project.liveUrl) && (
                <div className="mt-9 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center rounded-lg bg-indigo-500 text-white hover:bg-indigo-400 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] px-5 text-sm font-medium text-zinc-950 transition hover:bg-white"
                    >
                      Visit project
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center rounded-lg border border-zinc-800 px-5 text-sm text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-900"
                    >
                      View source
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Overview */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <Reveal>
              <div className="lg:sticky lg:top-28 lg:self-start">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  Overview
                </span>

                <h2 className="mt-5 text-3xl font-semibold tracking-tight">
                  Why this project exists.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <p className="text-lg leading-9 text-zinc-400">
                {project.overview}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Problem */}
      <section className="border-t border-zinc-800/70 py-20 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <Reveal>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  Problem
                </span>

                <h2 className="mt-5 text-3xl font-semibold tracking-tight">
                  The challenge.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <p className="text-lg leading-9 text-zinc-400">
                {project.problem}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Approach */}
      <section className="border-t border-zinc-800/70 py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                Engineering
              </span>

              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                How I approached it.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 md:grid-cols-2">
            {project.approach.map((item, index) => (
              <Reveal
                key={item}
                delay={(index % 3) as 0 | 1 | 2}
              >
                <div className="flex h-full gap-5 bg-[#111113] p-7">
                  <span className="font-mono text-[10px] text-indigo-400/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm leading-7 text-zinc-500">
                    {item}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Architecture + Security */}
      <section className="border-t border-zinc-800/70 py-20 sm:py-28">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-zinc-800 bg-[#111113] p-7 sm:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  Architecture
                </span>

                <h2 className="mt-5 text-2xl font-semibold">
                  System design
                </h2>

                <ul className="mt-8 space-y-4">
                  {project.architecture.map(
                    (item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-zinc-500"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="rounded-2xl border border-zinc-800 bg-[#111113] p-7 sm:p-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  Security
                </span>

                <h2 className="mt-5 text-2xl font-semibold">
                  Security considerations
                </h2>

                <ul className="mt-8 space-y-4">
                  {project.security.map(
                    (item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-zinc-500"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/70" />
                        {item}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Outcomes */}
      <section className="border-t border-zinc-800/70 py-20 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <Reveal>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  Outcomes
                </span>

                <h2 className="mt-5 text-3xl font-semibold tracking-tight">
                  What it achieves.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <ul className="space-y-5">
                {project.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 border-b border-zinc-800/70 pb-5 text-zinc-400"
                  >
                    <Check className="h-4 w-4 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>
    </article>
  );
}