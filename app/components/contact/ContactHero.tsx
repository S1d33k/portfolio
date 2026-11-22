import { ArrowDown, Mail } from "lucide-react";
import Container from "../ui/Container";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/70">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(99,102,241,0.10),transparent_34%)]" />

      <Container className="relative py-24 sm:py-32 lg:py-40">
        <div className="max-w-4xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-400/5">
              <Mail className="h-4 w-4 text-indigo-300" />
            </span>

            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-indigo-300">
              Contact
            </span>
          </div>

          <h1 className="hero-enter text-[clamp(3rem,8vw,6.8rem)] font-semibold leading-[0.9] tracking-[-0.065em] text-zinc-100">
            Let's build
            <span className="block text-zinc-500">
              something useful.
            </span>
          </h1>

          <p className="hero-enter hero-delay-1 mt-8 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            Have a system to build, an automation problem to solve, or an
            application that needs a security-minded engineer? Start the
            conversation.
          </p>

          <div className="hero-enter hero-delay-2 mt-10 flex flex-wrap gap-3">
            {[
              "Full-Stack",
              "Automation",
              "Security",
              "Backend",
              "Systems",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 flex items-center gap-3 text-zinc-600">
          <ArrowDown className="h-4 w-4 animate-bounce" />

          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Start a conversation
          </span>
        </div>
      </Container>
    </section>
  );
}