import { Bot, Code2, ShieldAlert } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

export default function BuildBreakPanel() {
  return (
    <section className="border-b border-zinc-800/70 bg-zinc-950/40">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="grid overflow-hidden rounded-2xl border border-zinc-800 lg:grid-cols-2">
            <div className="relative bg-zinc-900/40 p-8 sm:p-10 lg:p-12">
              <div className="absolute right-8 top-8 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700">
                BUILD
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-400/5 text-indigo-300">
                <Code2 className="h-5 w-5" />
              </div>

              <h2 className="mt-10 text-3xl font-semibold tracking-tight text-zinc-100">
                Build securely.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-500">
                Security starts before deployment. I consider trust boundaries,
                validation, authentication, authorization, failure handling,
                and observability while designing the system.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Secure Architecture",
                  "Validation",
                  "Authentication",
                  "Authorization",
                  "Rate Limiting",
                  "Logging",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative border-t border-zinc-800 bg-zinc-950 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <div className="absolute right-8 top-8 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700">
                BREAK
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-rose-400/20 bg-rose-400/5 text-rose-300">
                <ShieldAlert className="h-5 w-5" />
              </div>

              <h2 className="mt-10 text-3xl font-semibold tracking-tight text-zinc-100">
                Think like an attacker.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-500">
                I question assumptions, examine abuse cases, test access
                boundaries, and look for ways application behavior can diverge
                from what the developer intended.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Attack Surface",
                  "Abuse Cases",
                  "Access Control",
                  "Edge Cases",
                  "Threat Modeling",
                  "Validation",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-zinc-800 bg-zinc-900/20 p-7 sm:flex-row sm:items-center sm:p-8">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/5 text-emerald-300">
              <Bot className="h-5 w-5" />
            </div>

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-400/80">
                AUTOMATE
              </p>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Once a useful security process is understood, repetitive parts
                can often be turned into reliable automation — making security
                checks faster, more consistent, and easier to repeat.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}