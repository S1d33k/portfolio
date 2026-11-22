import {
  Activity,
  CheckCircle2,
  LockKeyhole,
  Radar,
} from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

const statusItems = [
  {
    label: "SECURITY MODE",
    value: "ACTIVE",
    description: "Security-first engineering",
    icon: ShieldIcon,
  },
  {
    label: "TESTING SCOPE",
    value: "AUTHORIZED",
    description: "Controlled environments",
    icon: LockKeyhole,
  },
  {
    label: "ASSESSMENT",
    value: "SYSTEMATIC",
    description: "Methodology-driven testing",
    icon: Radar,
  },
  {
    label: "REMEDIATION",
    value: "ITERATIVE",
    description: "Fix, validate, improve",
    icon: Activity,
  },
];

function ShieldIcon() {
  return <CheckCircle2 className="h-4 w-4" />;
}

export default function SecurityStatus() {
  return (
    <section className="border-b border-zinc-800/70 bg-zinc-950/40">
      <Container className="py-14 sm:py-20">
        <Reveal>
          <div className="grid overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/30 sm:grid-cols-2 lg:grid-cols-4">
            {statusItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className={`group p-6 transition-colors duration-300 hover:bg-zinc-900/70 ${
                    index !== statusItems.length - 1
                      ? "border-b border-zinc-800 sm:border-r lg:border-b-0"
                      : ""
                  }`}
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                      {item.label}
                    </span>

                    <Icon className="h-4 w-4 text-emerald-400/80" />
                  </div>

                  <div className="font-mono text-sm font-medium tracking-wide text-zinc-200">
                    {item.value}
                  </div>

                  <p className="mt-2 text-sm text-zinc-600">
                    {item.description}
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