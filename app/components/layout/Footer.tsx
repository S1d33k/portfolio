import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/70">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-600">
          © {new Date().getFullYear()} Abubakar Sadiq
        </p>

      <div className="flex items-center gap-5 text-sm text-zinc-600">
        <a
          href="YOUR_GITHUB_URL"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-zinc-300"
        >
          GitHub
        </a>
      
        <a
          href="YOUR_LINKEDIN_URL"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-zinc-300"
        >
          LinkedIn
        </a>
      </div>
      </Container>
    </footer>
  );
}