import {
  Bot,
  Code2,
  Shield,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const principles = [
  {
    number: "01",
    icon: Code2,
    title: "Build",
    description:
      "I design and build complete software systems, from interfaces and APIs to databases, authentication, and the infrastructure connecting them.",
  },
  {
    number: "02",
    icon: Shield,
    title: "Break",
    description:
      "I look at software from an attacker's perspective. Understanding how systems fail helps me build applications that are more resilient.",
  },
  {
    number: "03",
    icon: Bot,
    title: "Automate",
    description:
      "When a process is repetitive and predictable, I look for ways to turn it into a reliable system instead of repeating the work manually.",
  },
];

export default function EngineeringIdentity() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Engineering Identity"
            title="Build. Break. Automate."
            description="Three perspectives that influence how I approach software."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <Reveal
                key={principle.number}
                delay={(index + 1) as 1 | 2 | 3}
              >
                <article className="group h-full rounded-2xl border border-zinc-800 bg-[#111113] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-zinc-700 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-indigo-400/60">
                      {principle.number}
                    </span>

                    <Icon className="h-5 w-5 text-zinc-600 transition-colors duration-300 group-hover:text-indigo-400" />
                  </div>

                  <h3 className="mt-12 text-2xl font-semibold tracking-tight">
                    {principle.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-zinc-500">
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