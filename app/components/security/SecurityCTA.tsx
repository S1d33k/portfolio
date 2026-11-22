import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../motion/Reveal";

export default function SecurityCTA() {
  return (
    <section>
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-12 lg:p-16">
            <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="relative max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                Responsible Security
              </span>

              <h2 className="mt-5 text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-none tracking-[-0.05em] text-zinc-100">
                Find the weakness.
                <span className="block text-zinc-500">
                  Understand it. Fix it.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-zinc-500">
                Security work is most valuable when it leads to better
                engineering. My focus is understanding vulnerabilities,
                communicating their impact, and helping build stronger systems.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/projects">
                  View Security Projects
                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>

                <Button to="/contact" variant="secondary">
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}