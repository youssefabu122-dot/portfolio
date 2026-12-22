import { site } from "../data/site";

export function Footer() {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8 text-sm text-muted">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <a href="#home" className="flex min-h-11 items-center font-medium transition-colors hover:text-accent">
        Back to top
      </a>
    </footer>
  );
}
