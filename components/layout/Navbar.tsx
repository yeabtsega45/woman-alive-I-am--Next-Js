"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#context", label: "CONTEXT CREATOR" },
  { href: "#iam", label: "iAM" },
  { href: "#you", label: "YOU" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`border-b transition-colors duration-500 ${
          open || scrolled
            ? "border-white/10 bg-ink/80 backdrop-blur-xl"
            : "border-transparent bg-gradient-to-b from-black/55 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-6 md:px-12 lg:px-16">
          <div className="hidden font-serif text-sm tracking-wide text-cream/80 xl:block xl:text-base">
            the most interesting
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-sm md:text-base">
            <span className="font-sans font-light">woman</span>
            <span className="mx-1 font-semibold text-alive">(</span>
            <span className="font-serif font-semibold tracking-tight">ALIVE!</span>
            <span className="font-semibold text-alive">)</span>
          </div>

          <nav className="hidden items-center gap-6 text-[11px] tracking-[0.18em] text-cream/70 lg:flex xl:gap-8 xl:tracking-[0.22em]">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 transition-colors duration-300 hover:text-cream"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-alive transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="ml-auto text-[11px] tracking-[0.28em] text-cream/80 lg:hidden"
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-white/10 bg-ink/95 backdrop-blur-xl transition-[max-height,border-color] duration-500 lg:hidden ${
          open ? "max-h-72 border-b" : "max-h-0 border-b-transparent"
        }`}
      >
        <nav className="flex flex-col gap-5 px-6 py-6 text-sm tracking-[0.22em] text-cream/80">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="w-fit border-b border-transparent pb-1 transition-colors hover:border-alive hover:text-alive"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
