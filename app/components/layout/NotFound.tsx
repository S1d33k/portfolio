import { Link } from "react-router";
import { ArrowLeft, Terminal } from "lucide-react";
import Container from "../ui/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-72px)] items-center">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50">
            <Terminal className="h-5 w-5 text-indigo-400" />
          </div>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-indigo-300">
            ERROR 404
          </p>

          <h1 className="mt-5 text-[clamp(3rem,8vw,6rem)] font-semibold leading-none tracking-[-0.06em] text-zinc-100">
            Page not found.
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-zinc-500">
            The requested route doesn't exist or may have moved somewhere
            else.
          </p>

          <Link
            to="/"
            className="group mt-9 inline-flex min-h-12 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-5 text-sm font-medium text-zinc-100 transition-all duration-300 hover:border-zinc-500 hover:bg-zinc-800"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back Home
          </Link>
        </div>
      </Container>
    </section>
  );
}