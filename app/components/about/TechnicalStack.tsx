import Container from "../ui/Container";
import Reveal from "../motion/Reveal";
import SectionHeading from "../ui/SectionHeading";

const stack = [
  {
    category: "Frontend",
    description:
      "Interfaces and frontend systems built with reusable components and responsive design.",
    technologies: [
      "React",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },

  {
    category: "Backend",
    description:
      "API-driven backend systems with an emphasis on clean architecture and reliability.",
    technologies: [
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
      "Authentication",
    ],
  },

  {
    category: "Automation",
    description:
      "Scripts, bots, integrations, and workflows that remove repetitive operations.",
    technologies: [
      "Python",
      "APIs",
      "Webhooks",
      "Bots",
      "Workflow Automation",
    ],
  },

  {
    category: "Security",
    description:
      "Security testing and defensive engineering informed by an offensive mindset.",
    technologies: [
      "Web Security",
      "API Security",
      "OWASP",
      "Pentesting",
      "Reconnaissance",
    ],
  },
];

export default function TechnicalStack() {
  return (
    <section className="border-t border-zinc-800/70 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technical Stack"
            title="Tools are important. Understanding is more important."
            description="These are the technologies and areas I currently use to build, test, and automate systems."
          />
        </Reveal>

        <div className="mt-14 divide-y divide-zinc-800/70 rounded-2xl border border-zinc-800 bg-[#111113]">
          {stack.map((group, index) => (
            <Reveal
              key={group.category}
              delay={(index % 3) as 0 | 1 | 2}
            >
              <div className="grid gap-6 p-7 sm:p-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-12">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {group.category}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-600">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-2">
                  {group.technologies.map(
                    (technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-zinc-800 bg-zinc-950/50 px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-zinc-500 transition hover:border-zinc-700 hover:text-zinc-300"
                      >
                        {technology}
                      </span>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}