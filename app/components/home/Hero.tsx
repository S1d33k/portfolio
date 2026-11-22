import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Container from "../ui/Container";
import Button from "../ui/Button";
import SystemOverview from "./SystemOverview";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* background glow */}
      <div className="pointer-events-none absolute left-1/2 top-[-250px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[140px]" />

      <Container className="relative grid min-h-[calc(100vh-72px)] items-center gap-16 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 lg:py-24">
        {/* Content */}
        <div className="max-w-3xl">
          <div className="hero-enter">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-indigo-400" />

              <span className="font-mono text-[10px] font-medium tracking-[0.22em] text-indigo-300 sm:text-xs">
                FULL-STACK · AUTOMATION · PENTESTING
              </span>
            </div>
          </div>

          <h1 className="hero-enter hero-delay-1 text-[clamp(3rem,7vw,5.8rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-zinc-100">
            I build secure, reliable, and{" "}
            <span className="text-zinc-500">
              automated web systems.
            </span>
          </h1>

          <p className="hero-enter hero-delay-2 mt-8 max-w-2xl text-base leading-7 text-zinc-500 sm:text-lg sm:leading-8">
            Full-stack applications, automation systems, and
            security-focused engineering built with reliability
            and performance in mind.
          </p>

          <div className="hero-enter hero-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/projects">
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <Button to="/contact" variant="secondary">
              Get In Touch
              <ArrowDownRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* technical metadata */}
          <div className="hero-enter hero-delay-4 mt-12 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-700">
            <span>Node.js</span>
            <span>React</span>
            <span>Python</span>
            <span>Security</span>
          </div>
        </div>

        {/* Visual */}
        <div className="hero-enter hero-delay-2">
          <div className="mx-auto w-full max-w-[480px]">
            {/* profile */}
            <div className="mb-5 flex items-center gap-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-zinc-700 bg-zinc-900">
                <img
                  src="/images/profile.png"
                  alt="Abubakar Sadiq"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-zinc-200">
                  Abubakar Sadiq
                </p>

                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                  Security-Focused Engineer
                </p>
              </div>
            </div>

            <SystemOverview />

            <Link
              to="/about"
              className="group mt-5 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/30 px-5 py-4 transition hover:border-zinc-700 hover:bg-zinc-900/60"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                Explore my approach
              </span>

              <ArrowRight className="h-4 w-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-zinc-300" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}