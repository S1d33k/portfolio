import {
  Boxes,
  Cpu,
  Database,
  Eye,
  GitBranch,
  ShieldCheck,
} from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

const architecture = [
  {
    title: "Triggers",
    description: "Events that initiate an automated workflow.",
    icon: GitBranch,
  },
  {
    title: "Workers",
    description: "Processes responsible for performing individual tasks.",
    icon: Cpu,
  },
  {
    title: "State",
    description: "Data required to track progress and workflow context.",
    icon: Database,
  },
  {
    title: "Controls",
    description: "Validation, authentication, limits, and failure boundaries.",
    icon: ShieldCheck,
  },
  {
    title: "Observability",
    description: "Logs, status, errors, and execution visibility.",
    icon: Eye,
  },
  {
    title: "Composition",
    description: "Reusable components that can form larger workflows.",
    icon: Boxes,
  },
];

export default function AutomationArchitecture() {
  return (
    <section className="border-b border-zinc-800/70">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-7 bg-indigo-400" />

                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                  Architecture
                </span>
              </div>

              <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-zinc-100">
                Reliable automation
                <span className="block text-zinc-500">
                  needs structure.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-zinc-500">
                As automation grows, a collection of scripts can quickly
                become difficult to maintain. I prefer systems with clear
                boundaries, reusable components, observable execution, and
                explicit failure handling.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2">
              {architecture.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group bg-zinc-950 p-6 transition-colors duration-300 hover:bg-zinc-900"
                  >
                    <Icon className="h-5 w-5 text-zinc-600 transition-colors group-hover:text-indigo-300" />

                    <h3 className="mt-8 text-base font-medium text-zinc-200">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}