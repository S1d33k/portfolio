import {
  ArrowUpRight,
  Mail,
} from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../motion/Reveal";

const contactLinks = [
  {
    label: "Email",
    value: "your-email@example.com",
    href: "mailto:your-email@example.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/yourusername",
    href: "https://github.com/yourusername",
    icon: "Github",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yourusername",
    href: "https://linkedin.com/in/yourusername",
    icon: "Linkedin",
  },
];

export default function ContactDetails() {
  return (
    <section className="border-b border-zinc-800/70 bg-zinc-950/40">
      <Container className="py-14 sm:py-20">
        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {contactLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noreferrer"
                      : undefined
                  }
                  className="group rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900/60"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-500 transition-colors group-hover:border-indigo-400/20 group-hover:text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-zinc-700 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-400" />
                  </div>

                  <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                    {link.label}
                  </p>

                  <p className="mt-2 break-all text-sm text-zinc-300">
                    {link.value}
                  </p>
                </a>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}