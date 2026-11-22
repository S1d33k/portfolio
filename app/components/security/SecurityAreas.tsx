import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

const areas = [
  {
    number: "01",
    title: "Web Security",
    items: [
      "Application security",
      "Input validation",
      "Session security",
      "Security headers",
      "Common web vulnerabilities",
    ],
  },
  {
    number: "02",
    title: "API Security",
    items: [
      "Authentication",
      "Authorization",
      "Request validation",
      "Rate limiting",
      "Data exposure",
    ],
  },
  {
    number: "03",
    title: "Secure Engineering",
    items: [
      "Secure backend design",
      "Access control",
      "Error handling",
      "Logging",
      "Defensive architecture",
    ],
  },
];

export default function SecurityAreas() {
  return (
    <section className="border-b border-zinc-800/70">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-7 bg-indigo-400" />

              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                Areas of Focus
              </span>
            </div>

            <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-zinc-100">
              Security is part of
              <span className="text-zinc-500"> the architecture.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {areas.map((area, index) => (
            <Reveal
              key={area.number}
              delay={(index + 1) as 1 | 2 | 3}
            >
              <article className="h-full rounded-2xl border border-zinc-800 bg-zinc-900/20 p-7">
                <span className="font-mono text-xs text-indigo-400">
                  {area.number}
                </span>

                <h3 className="mt-8 text-2xl font-medium text-zinc-200">
                  {area.title}
                </h3>

                <ul className="mt-8 space-y-3">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-zinc-500"
                    >
                      <span className="h-1 w-1 rounded-full bg-zinc-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}