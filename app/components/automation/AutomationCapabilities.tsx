import {
  Bot,
  CloudCog,
  DatabaseZap,
  GitBranch,
  RefreshCw,
  Webhook,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const capabilities = [
  {
    title: "API Integrations",
    description:
      "Connect external services and build reliable data flows between systems.",
    icon: CloudCog,
    technologies: ["REST", "HTTP", "JSON"],
  },
  {
    title: "Workflow Automation",
    description:
      "Turn multi-step operational processes into repeatable software workflows.",
    icon: GitBranch,
    technologies: ["Python", "Tasks", "Pipelines"],
  },
  {
    title: "Bots & Agents",
    description:
      "Build software that reacts to events, performs tasks, and interacts with services.",
    icon: Bot,
    technologies: ["Python", "Node.js", "APIs"],
  },
  {
    title: "Webhooks",
    description:
      "Use events to trigger downstream operations without unnecessary polling.",
    icon: Webhook,
    technologies: ["Events", "Callbacks", "Queues"],
  },
  {
    title: "Data Processing",
    description:
      "Collect, validate, transform, normalize, and route information automatically.",
    icon: DatabaseZap,
    technologies: ["Python", "JSON", "Processing"],
  },
  {
    title: "Scheduled Tasks",
    description:
      "Automate recurring operations while keeping execution observable and predictable.",
    icon: RefreshCw,
    technologies: ["Cron", "Workers", "Jobs"],
  },
];

export default function AutomationCapabilities() {
  return (
    <section className="border-b border-zinc-800/70 bg-zinc-950/40">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                Connect systems.
                <span className="text-zinc-500"> Remove friction.</span>
              </>
            }
            description="The useful part of automation is not the script itself. It is the operational leverage created when systems can reliably handle work without constant manual intervention."
          />
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <Reveal
                key={capability.title}
                delay={(index % 4) as 0 | 1 | 2 | 3}
              >
                <article className="group h-full rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-500 transition-colors group-hover:border-indigo-400/20 group-hover:text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-7 text-lg font-medium text-zinc-200">
                    {capability.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {capability.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {capability.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-zinc-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}