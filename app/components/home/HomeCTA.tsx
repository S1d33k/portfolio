import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";
import Button from "../ui/Button";

export default function HomeCTA() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/15 via-[#111113] to-[#111113] px-7 py-16 sm:px-12 sm:py-20 lg:px-16">
            {/* glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/15 blur-[100px]" />

            <div className="relative max-w-3xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                Let's work together
              </span>

              <h2 className="mt-5 text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-zinc-100">
                Let's build something useful.
              </h2>

              <p className="mt-7 mb-2 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                I'm interested in technically challenging projects,
                automation systems, secure applications, and products
                that solve real problems.
              </p>

              <Button to="/contact">
                Get In Touch
                <ArrowUpRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}