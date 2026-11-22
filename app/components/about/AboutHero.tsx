import { ArrowDown } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

export default function AboutHero() {
  return (
    <section className="border-b border-zinc-800/70 py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <Reveal>
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-indigo-400" />

                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                  About Me
                </span>
              </div>

              <h1 className="max-w-4xl text-[clamp(3rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
                I build systems with an{" "}
                <span className="text-zinc-500">
                  engineer's mindset.
                </span>
              </h1>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="max-w-xl lg:pb-2">
              <p className="text-lg leading-8 text-zinc-400">
                I'm a full-stack developer, automation engineer,
                and penetration tester interested in building
                systems that are useful, reliable, secure, and
                difficult to break.
              </p>

              <p className="mt-6 text-base leading-8 text-zinc-600">
                I enjoy understanding how systems work beneath
                the surface — then using that understanding to
                build better ones.
              </p>

              <div className="mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-700">
                <ArrowDown className="h-4 w-4 text-indigo-400" />
                Scroll to explore
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}