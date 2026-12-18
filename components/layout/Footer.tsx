import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 bg-ink">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-alive to-inquiry" />

      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start justify-center gap-8 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16 xl:px-20">
        <Link
          href="/"
          aria-label="Woman Alive home"
          className="group relative flex items-center"
        >
          <div className="relative flex h-[100px] w-[170px] items-center justify-center">
            <svg
              viewBox="0 0 180 100"
              fill="none"
              className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <path
                  key={i}
                  d={`M 12 ${45 + i * 2} C 48 ${5 + i * 2}, 125 ${5 + i * 2}, 166 ${43 + i * 2}`}
                  stroke="#E6005C"
                  strokeWidth="0.8"
                  opacity={0.2 + i * 0.045}
                />
              ))}

              {Array.from({ length: 9 }).map((_, i) => (
                <path
                  key={`bottom-${i}`}
                  d={`M 12 ${55 + i * 2} C 48 ${95 + i * 2}, 125 ${95 + i * 2}, 166 ${57 + i * 2}`}
                  stroke="#E6005C"
                  strokeWidth="0.8"
                  opacity={0.2 + i * 0.045}
                />
              ))}
            </svg>

            <span className="relative z-10 font-sans text-[17px] tracking-[-0.5px] whitespace-nowrap text-cream">
              woman
              <span className="ml-1 font-serif font-semibold tracking-[1px] text-alive">
                ( ALIVE! )
              </span>
            </span>
          </div>
        </Link>

        <Link
          href="#inquery"
          className="group flex items-center gap-3"
        >
          <span className="font-serif text-3xl leading-none font-medium text-alive">
            (
          </span>

          <span className="border-b border-inquiry pb-1 font-sans text-sm text-inquiry transition-colors duration-300 group-hover:text-cream sm:text-base">
            the inQUERY way
          </span>

          <span className="font-serif text-3xl leading-none font-medium text-alive">
            )
          </span>
        </Link>
      </div>

      {/* Bottom Editorial Line */}
      <div className="relative mx-auto flex max-w-[1600px] flex-col justify-between gap-3 border-t border-white/[0.07] px-6 py-5 sm:px-10 md:flex-row md:items-center lg:px-16 xl:px-20">
        <p className="font-modern text-[9px] uppercase tracking-[0.18em] text-white/30">
          © 2026 WOMAN (ALIVE!)
        </p>

        <p className="font-modern text-[9px] uppercase tracking-[0.18em] text-white/30">
          GROWTH BEGINS WITH A DIFFERENT PERSPECTIVE.
        </p>
      </div>
    </footer>
  );
}
