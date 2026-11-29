"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-paper mix-blend-difference transition-[padding] duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="text-[13px] font-semibold uppercase tracking-[0.14em] md:text-[15px] md:tracking-[0.18em]">
            {site.name}
          </a>
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="group label relative inline-block py-2">
                    {item.label}
                    <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="label -mr-3 px-3 py-3 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-ink px-5 pb-10 pt-5 text-paper transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] md:text-[15px] md:tracking-[0.18em]">{site.name}</span>
          <button type="button" className="label -mr-3 px-3 py-3" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-auto">
          <ol className="flex flex-col gap-1">
            {nav.map((item, i) => (
              <li
                key={item.href}
                className="transition-[transform,opacity] duration-700 ease-[var(--ease-out-quint)]"
                style={{
                  transform: open ? "none" : "translateY(16px)",
                  opacity: open ? 1 : 0,
                  transitionDelay: open ? `${120 + i * 60}ms` : "0ms",
                }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-1 text-[13vw] font-semibold uppercase leading-[1] tracking-[-0.03em]"
                >
                  <span className="label text-muted">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </>
  );
}
