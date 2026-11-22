import {
  Braces,
  Database,
  KeyRound,
  Network,
  Server,
  Settings,
  UserRound,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../motion/Reveal";

const surfaces = [
  {
    title: "Web Applications",
    description:
      "Application behavior, input handling, sessions, data flows, and common web security weaknesses.",
    icon: Network,
  },
  {
    title: "APIs",
    description:
      "Endpoints, request validation, authorization boundaries, data exposure, and API-specific security controls.",
    icon: Braces,
  },
  {
    title: "Authentication",
    description:
      "Login flows, session handling, credential boundaries, recovery mechanisms, and authentication assumptions.",
    icon: KeyRound,
  },
  {
    title: "Authorization",
    description:
      "Role boundaries, object access, privilege separation, and whether users can access what they should not.",
    icon: UserRound,
  },
  {
    title: "Data & Storage",
    description:
      "Sensitive data handling, database access boundaries, persistence, and exposure risks.",
    icon: Database,
  },
  {
    title: "Infrastructure",
    description:
      "Application configuration, service boundaries, deployment assumptions, logging, and operational controls.",
    icon: Server,
  },
  {
    title: "Business Logic",
    description:
      "Security issues that emerge from workflows, state transitions, assumptions, and unexpected application behavior.",
    icon: Settings,
  },
];

export default function AttackSurface() {
  return (
    <section className="border-b border-zinc-800/70 bg-zinc-950/40">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            eyebrow="Attack Surface"
            title={
              <>
                Security lives
                <span className="text-zinc-500"> between components.</span>
              </>
            }
            description="A secure application is more than a secure endpoint. I look at the relationships between interfaces, identities, data, business logic, and infrastructure."
          />
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {surfaces.map((surface, index) => {
            const Icon = surface.icon;

            return (
              <Reveal
                key={surface.title}
                delay={(index % 4) as 0 | 1 | 2 | 3}
              >
                <article className="group h-full rounded-xl border border-zinc-800 bg-zinc-900/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-500 transition-colors group-hover:border-indigo-400/20 group-hover:text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-7 text-lg font-medium text-zinc-200">
                    {surface.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {surface.description}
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