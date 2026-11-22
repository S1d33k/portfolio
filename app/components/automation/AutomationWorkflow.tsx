import {
  Database,
  Filter,
  Play,
  Send,
  Workflow,
  Zap,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const stages = [
  {
    number: "01",
    title: "Trigger",
    description:
      "An event, schedule, webhook, API request, or system condition starts the workflow.",
    icon: Zap,
  },
  {
    number: "02",
    title: "Collect",
    description:
      "The system gathers the information required to perform the operation.",
    icon: Database,
  },
  {
    number: "03",
    title: "Process",
    description:
      "Data is validated, transformed, filtered, and prepared for the next stage.",
    icon: Filter,
  },
  {
    number: "04",
    title: "Execute",
    description:
      "The automation performs the required operation through internal logic or external APIs.",
    icon: Play,
  },
  {
    number: "05",
    title: "Respond",
    description:
      "The system stores results, sends notifications, updates services, or triggers another workflow.",
    icon: Send,
  },
];

export default function AutomationWorkflow() {
  return (
    <section className="border-b border-zinc-800/70">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Workflow"
            title={
              <>
                Automation is a
                <span className="text-zinc-500"> system, not a script.</span>
              </>
            }
            description="Good automation connects multiple stages into a predictable process. Each stage should have a clear responsibility, observable behavior, and sensible failure handling."
          />
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-[2.15rem] top-10 hidden h-[calc(100%-5rem)] w-px bg-zinc-800 lg:block" />

          <div className="space-y-4">
            {stages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <Reveal
                  key={stage.number}
                  delay={(index % 4) as 0 | 1 | 2 | 3}
                >
                  <article className="group relative flex gap-5 rounded-xl border border-zinc-800 bg-zinc-900/20 p-5 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/50 sm:p-6 lg:items-center">
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-indigo-300">
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[10px] text-indigo-400">
                          {stage.number}
                        </span>

                        <h3 className="text-lg font-medium text-zinc-200">
                          {stage.title}
                        </h3>
                      </div>

                      <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                        {stage.description}
                      </p>
                    </div>

                    <Workflow className="hidden h-4 w-4 text-zinc-800 transition-colors group-hover:text-zinc-600 sm:block" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}