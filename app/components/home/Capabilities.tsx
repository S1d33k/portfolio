import {
  Code2,
  GitBranch,
  ShieldCheck,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const capabilities = [
  {
    number: "01",
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "I build complete web systems from interface to backend, API, database, authentication, and deployment.",
    technologies: [
      "React",
      "Node.js",
      "JavaScript",
      "APIs",
    ],
  },

  {
    number: "02",
    icon: GitBranch,
    title: "Automation Engineering",
    description:
      "I turn repetitive processes into reliable automated workflows, scripts, bots, and systems.",
    technologies: [
      "Python",
      "Automation",
      "Bots",
      "Workflows",
    ],
  },

  {
    number: "03",
    icon: ShieldCheck,
    title: "Penetration Testing",
    description:
      "I approach applications from an attacker's perspective to identify weaknesses before they become real problems.",
    technologies: [
      "Web Security",
      "API Security",
      "OWASP",
      "Pentesting",
    ],
  },
];

export default function Capabilities() {
  return (
    <section className="border-t border-zinc-800/70 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="What I build."
            description="My work sits at the intersection of software engineering, automation, and security."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <Reveal
                key={capability.number}
                delay={(index + 1) as 1 | 2 | 3}
              >
                <article className="group relative h-full overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-zinc-700 hover:bg-[#141416] sm:p-8">
                  {/* number */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-700">
                      {capability.number}
                    </span>

                    <Icon className="h-5 w-5 text-zinc-600 transition-colors duration-300 group-hover:text-indigo-400" />
                  </div>

                  <h3 className="mt-12 text-xl font-semibold tracking-tight text-zinc-100">
                    {capability.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-500">
                    {capability.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {capability.technologies.map(
                      (technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-600"
                        >
                          {technology}
                        </span>
                      )
                    )}
                  </div>

                  <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-indigo-500/5 blur-3xl transition duration-500 group-hover:bg-indigo-500/10" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}