import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";
import Button from "../ui/Button";

export default function ContactCTA() {
  return (
    <section className="border-t border-zinc-800/70">
      <Container className="py-20 sm:py-28">
        <Reveal>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                Prefer exploring first?
              </p>

              <h2 className="mt-3 text-2xl font-medium tracking-tight text-zinc-200">
                See what I've built.
              </h2>
            </div>

            <Button to="/projects" variant="secondary">
              Explore Projects

              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}