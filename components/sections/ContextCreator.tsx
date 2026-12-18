
import type { CSSProperties } from "react";

const phrases = [
  {
    text: "the most interesting*",
    color: "text-[#f4df00]",
    indent: 0,
  },
  {
    text: "woman ( ALIVE! )",
    color: "text-[#d41467]",
    indent: 7,
  },
  {
    text: "creates growth context",
    color: "text-[#f4f0e8]",
    indent: 14,
  },
  {
    text: "through story + system design.",
    color: "text-[#f4f0e8]",
    indent: 21,
  },
  {
    text: "& the knew lens",
    color: "text-[#d41467]",
    indent: 28,
  },
  {
    text: "reforms the iAM.",
    color: "text-[#f4f0e8]",
    indent: 35,
  },
  {
    text: "so the right people see you.",
    color: "text-[#f4df00]",
    indent: 42,
  },
];

export default function ContextCreator() {
  return (
    <section
      id="context"
      className="relative overflow-hidden bg-[#111111] px-6 py-24 md:px-12 md:py-32 lg:px-16 lg:py-36"
    >

      {/* Subtle Background Accent */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#d41467]/[0.035] blur-[120px]" />

      <div className="relative mx-auto flex min-h-[650px] max-w-[1450px] flex-col justify-between md:min-h-[750px]">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-3">
          <span className="h-px w-8 bg-[#d41467]" />

          <span className="text-[9px] font-medium tracking-[0.25em] text-white/40">
            CONTEXT CREATOR / 01
          </span>
        </div>

        {/* Main Typography */}
        <div className="flex flex-col gap-2 md:gap-3 lg:gap-4">

          {phrases.map((phrase, index) => (
            <div
              key={phrase.text}
              className={`context-line animate-reveal ${phrase.color} font-editorial text-[clamp(1.4rem,3.5vw,3.5rem)] leading-[1.12] tracking-[-0.025em]`}
              style={{
                "--indent": `${phrase.indent}%`,
                animationDelay: `${index * 100}ms`,
              } as CSSProperties}
            >
              <span>{phrase.text}</span>
            </div>
          ))}

        </div>

        {/* Footer Note */}
        <div className="mt-24 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="max-w-2xl text-[9px] font-medium leading-6 tracking-[0.2em] text-white/45 md:text-[10px]">
            <span className="mr-2 text-[#f4df00]">*</span>
            EACH PHRASE IS A PORTAL. CHOOSE CAREFULLY. WORDS SHAPE BACK.
          </p>

          <a
            href="#iam"
            className="group flex w-fit items-center gap-3 text-[9px] tracking-[0.2em] text-white/60 transition-colors hover:text-[#f4df00]"
          >
            DISCOVER THE iAM

            <span className="text-[#d41467] transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}
