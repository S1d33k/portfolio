import {
  Activity,
  Bot,
  GitBranch,
  Zap,
} from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

const systems = [
  {
    label: "AUTOMATION",
    value: "ACTIVE",
    description: "Workflow execution",
    icon: Bot,
  },
  {
    label: "INTEGRATIONS",
    value: "CONNECTED",
    description: "API-driven systems",
    icon: GitBranch,
  },
  {
    label: "PROCESSING",
    value: "EVENT-DRIVEN",
    description: "Trigger-based workflows",
    icon: Zap,
  },
  {
    label: "OBSERVABILITY",
    value: "TRACKED",
    description: "Logs and failure handling",
    icon: Activity,
  },
];

export default function AutomationStatus() {
  return (
    <section className="border-b border-zinc-800/70 bg-zinc-950/40">
      <Container className="py-14 sm:py-20">
        <Reveal>
          <div className="grid overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 sm:grid-cols-2 lg:grid-cols-4">
            {systems.map((system, index) => {
              const Icon = system.icon;

              return (
                <div
                  key={system.label}
                  className={`group p-6 transition-colors duration-300 hover:bg-zinc-900/70 ${
                    index !== systems.length - 1
                      ? "border-b border-zinc-800 sm:border-r lg:border-b-0"
                      : ""
                  }`}
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                      {system.label}
                    </span>

                    <Icon className="h-4 w-4 text-emerald-400/80" />
                  </div>

                  <div className="font-mono text-sm font-medium tracking-wide text-zinc-200">
                    {system.value}
                  </div>

                  <p className="mt-2 text-sm text-zinc-600">
                    {system.description}
                  </p>

                  <div className="mt-6 h-px bg-zinc-800">
                    <div className="h-px w-1/3 bg-emerald-400/60 transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}