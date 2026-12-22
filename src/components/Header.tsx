import { useEffect, useRef, useState } from "react";
import { navigation, site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { Icon } from "./Icon";

const sectionIds = navigation.map((item) => item.id);

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line/60 bg-canvas">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between">
        <a href="#home" onClick={() => setOpen(false)} className="font-bold tracking-tight">
          {site.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navigation.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className="relative block py-5 text-[0.9375rem] font-medium text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-ink aria-[current]:text-ink aria-[current]:after:scale-x-100"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-2.5 grid size-11 place-items-center md:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="size-6" />
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-canvas shadow-2xl shadow-black/50 md:hidden"
      >
        <ul className="shell py-3">
          {navigation.map(({ id, label }) => (
            <li key={id} className="border-b border-line/60 last:border-0">
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-lg font-semibold text-muted aria-[current]:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
