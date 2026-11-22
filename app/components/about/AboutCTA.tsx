import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

export default function AboutCTA() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#111113] px-7 py-14 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px]" />

            <div className="relative max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                Next
              </span>

              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Interested in the work?
              </h2>

              <p className="mt-5 text-base leading-7 text-zinc-500">
                Explore the projects, security work, and
                automation systems I've built.
              </p>

              <Link
                to="/projects"
                className="group mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300 transition hover:text-white"
              >
                Explore projects

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}