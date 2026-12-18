"use client";

import { useState } from "react";

const phrases = [
  {
    text: "the most interesting*",
    color: "text-inquiry",
  },
  {
    text: "woman ( ALIVE! )",
    color: "text-alive",
  },
  {
    text: "creates growth context",
    color: "text-cream",
  },
  {
    text: "through story + system design.",
    color: "text-cream",
  },
  {
    text: "& the knew lens",
    color: "text-alive",
  },
  {
    text: "reforms the iAM.",
    color: "text-cream",
  },
  {
    text: "so the right people see you.",
    color: "text-inquiry",
  },
];

export default function ContextCreator() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="context"
      className="relative min-h-screen overflow-hidden bg-ink px-6 py-28 text-cream md:px-12 md:py-32 lg:px-16"
    >
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-alive/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-inquiry/10 blur-3xl" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-6 hidden font-sans text-[10rem] leading-none font-extralight tracking-tight text-white/[0.05] transition-opacity duration-500 select-none lg:block xl:right-16"
      >
        {String((active ?? 0) + 1).padStart(2, "0")}
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-14rem)] max-w-[1400px] flex-col justify-between">
        <div className="flex flex-col gap-3 md:gap-4 lg:gap-5">
          {phrases.map((phrase, index) => {
            const isDimmed = active !== null && active !== index;

            return (
              <div
                key={phrase.text}
                className={`portal-line ${phrase.color} ${
                  active === index ? "is-active" : ""
                } ${isDimmed ? "opacity-35" : "opacity-100"}`}
                style={{
                  ["--i" as string]: index,
                  animationDelay: `${index * 90}ms`,
                }}
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
              >
                <span className="phrase">{phrase.text}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-20 flex items-center gap-3 text-[9px] font-medium tracking-[0.22em] text-cream/60 sm:text-[10px] md:text-xs md:tracking-[0.24em]">
          <span className="text-inquiry">*</span>
          <span className="h-px w-8 bg-alive/80" />
          <p>EACH PHRASE IS A PORTAL. CHOOSE CAREFULLY. WORDS SHAPE BACK.</p>
        </div>
      </div>
    </section>
  );
}
