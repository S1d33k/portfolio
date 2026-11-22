import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the problem, constraints, users, attack surface, and desired outcome before writing code.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Choose an architecture that balances simplicity, performance, maintainability, and security.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Implement the system with clean interfaces, useful abstractions, and production-oriented engineering.",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Break assumptions, test failure paths, inspect edge cases, and approach the system from an attacker's perspective.",
  },
  {
    number: "05",
    title: "Automate",
    description:
      "Remove repetitive work and turn reliable processes into repeatable systems.",
  },
  {
    number: "06",
    title: "Improve",
    description:
      "Measure what matters, learn from failures, and continuously make the system more resilient.",
  },
];

export default function EngineeringApproach() {
  return (
    <section className="border-t border-zinc-800/70 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Engineering Approach"
            title="I think beyond making software work."
            description="Good engineering is about understanding the entire system — how it is built, how it fails, and how it can become better."
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 md:grid-cols-2 lg:grid-cols-3">
          {approach.map((item, index) => (
            <Reveal key={item.number} delay={(index % 3) as 0 | 1 | 2}>
              <article className="group h-full bg-[#111113] p-7 transition-colors duration-300 hover:bg-[#151517] sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-indigo-400/60">
                    {item.number}
                  </span>

                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 transition group-hover:bg-indigo-400" />
                </div>

                <h3 className="mt-10 text-lg font-semibold text-zinc-100">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-500">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}