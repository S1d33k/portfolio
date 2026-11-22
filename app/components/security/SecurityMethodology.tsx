import {
  ClipboardCheck,
  FileSearch,
  FlaskConical,
  Map,
  Search,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const methodology = [
  {
    number: "01",
    title: "Scope",
    description:
      "Define the application, environment, objectives, boundaries, and authorized testing surface.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Reconnaissance",
    description:
      "Understand the system and identify relevant technologies, interfaces, entry points, and trust boundaries.",
    icon: Search,
  },
  {
    number: "03",
    title: "Mapping",
    description:
      "Model application flows, authentication boundaries, APIs, inputs, roles, and important data paths.",
    icon: Map,
  },
  {
    number: "04",
    title: "Testing",
    description:
      "Evaluate security controls and assumptions against realistic abuse cases and application behavior.",
    icon: FlaskConical,
  },
  {
    number: "05",
    title: "Validation",
    description:
      "Separate meaningful findings from noise and verify that discovered weaknesses are reproducible and relevant.",
    icon: ShieldCheck,
  },
  {
    number: "06",
    title: "Reporting",
    description:
      "Translate technical findings into clear evidence, impact, risk, and practical remediation guidance.",
    icon: FileSearch,
  },
  {
    number: "07",
    title: "Remediation",
    description:
      "Improve the underlying system, validate the changes, and continuously strengthen the security model.",
    icon: Wrench,
  },
];

export default function SecurityMethodology() {
  return (
    <section className="border-b border-zinc-800/70">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Methodology"
            title={
              <>
                Methodical
                <span className="text-zinc-500"> by design.</span>
              </>
            }
            description="Security testing becomes more useful when it follows a repeatable process. The goal is not to find the most issues. The goal is to understand the system and identify weaknesses that actually matter."
          />
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 md:grid-cols-2 lg:grid-cols-3">
          {methodology.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.number} delay={(index % 4) as 0 | 1 | 2 | 3}>
                <article className="group h-full bg-zinc-950 p-7 transition-colors duration-300 hover:bg-zinc-900">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-indigo-400">
                      {item.number}
                    </span>

                    <Icon className="h-5 w-5 text-zinc-700 transition-colors duration-300 group-hover:text-indigo-400" />
                  </div>

                  <h3 className="mt-12 text-xl font-medium text-zinc-200">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {item.description}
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