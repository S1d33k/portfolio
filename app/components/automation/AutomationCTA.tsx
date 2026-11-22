import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../motion/Reveal";

export default function AutomationCTA() {
  return (
    <section>
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-12 lg:p-16">
            <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="relative max-w-2xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                Automation Engineering
              </span>

              <h2 className="mt-5 text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-none tracking-[-0.05em] text-zinc-100">
                If it happens repeatedly,
                <span className="block text-zinc-500">
                  it may be worth automating.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-zinc-500">
                The best automation is not the most complicated automation. It
                is the simplest reliable system that removes meaningful
                operational friction.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/projects">
                  View Automation Projects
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