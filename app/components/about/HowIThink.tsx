import Container from "../ui/Container";
import Reveal from "../motion/Reveal";
import SectionHeading from "../ui/SectionHeading";

const principles = [
  {
    title: "Understand the system",
    text:
      "Before changing something, I want to understand how its pieces interact. Architecture, dependencies, data flow, and failure points matter.",
  },
  {
    title: "Question assumptions",
    text:
      "Software often fails at the edges. I try to identify assumptions early and test what happens when those assumptions are wrong.",
  },
  {
    title: "Prefer useful complexity",
    text:
      "Complexity should solve a real problem. I prefer simple systems where possible, and introduce complexity only when it provides measurable value.",
  },
  {
    title: "Design for failure",
    text:
      "Systems should not assume everything will work. Errors, unexpected input, unavailable services, and security threats are part of the design problem.",
  },
];

export default function HowIThink() {
  return (
    <section className="border-t border-zinc-800/70 py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <Reveal>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Mindset"
                title="How I think."
              />
            </div>
          </Reveal>

          <div className="space-y-0">
            {principles.map((principle, index) => (
              <Reveal
                key={principle.title}
                delay={(index % 3) as 0 | 1 | 2}
              >
                <article className="border-b border-zinc-800/70 py-8 first:pt-0">
                  <div className="flex gap-6">
                    <span className="pt-1 font-mono text-[10px] text-indigo-400/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3 className="text-lg font-semibold text-zinc-200">
                        {principle.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">
                        {principle.text}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}