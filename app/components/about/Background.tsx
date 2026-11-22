import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

export default function Background() {
  return (
    <section className="border-t border-zinc-800/70 py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="max-w-4xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400">
              Background
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Curiosity drives the work.
            </h2>

            <div className="mt-8 space-y-6 text-base leading-8 text-zinc-500 sm:text-lg">
              <p>
                My background in physics developed the habit of
                looking at problems as systems — identifying
                relationships, constraints, variables, and
                failure conditions.
              </p>

              <p>
                Software engineering became the medium through
                which I could apply that way of thinking to
                practical problems.
              </p>

              <p>
                Today, my interests sit around full-stack
                development, automation, security, and building
                systems that can operate reliably in the real
                world.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}