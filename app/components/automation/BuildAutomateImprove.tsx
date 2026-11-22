import { Bot, Gauge, Wrench } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

const principles = [
  {
    number: "01",
    title: "Build",
    description:
      "Start with the actual problem. Design the workflow before writing the automation.",
    icon: Wrench,
  },
  {
    number: "02",
    title: "Automate",
    description:
      "Move predictable, repetitive operations into software that can execute them consistently.",
    icon: Bot,
  },
  {
    number: "03",
    title: "Improve",
    description:
      "Measure failures, remove unnecessary complexity, and continuously make the workflow better.",
    icon: Gauge,
  },
];

export default function BuildAutomateImprove() {
  return (
    <section className="border-b border-zinc-800/70 bg-zinc-950/40">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="mb-14 max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-7 bg-indigo-400" />

              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                Engineering Loop
              </span>
            </div>

            <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-zinc-100">
              Automate.
              <span className="text-zinc-500"> Then improve.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <Reveal
                key={principle.number}
                delay={(index + 1) as 1 | 2 | 3}
              >
                <article className="h-full rounded-2xl border border-zinc-800 bg-zinc-900/20 p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-indigo-400">
                      {principle.number}
                    </span>

                    <Icon className="h-5 w-5 text-zinc-700" />
                  </div>

                  <h3 className="mt-12 text-2xl font-medium text-zinc-200">
                    {principle.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-500">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}