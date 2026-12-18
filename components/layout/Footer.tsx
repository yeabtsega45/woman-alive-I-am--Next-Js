
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#111111]">

      {/* Subtle Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#d41467]/[0.04] blur-[100px]"
      />

      <div className="relative mx-auto flex min-h-[220px] w-full max-w-[1600px] flex-col justify-between gap-10 px-6 py-12 sm:px-10 md:flex-row md:items-center md:py-10 lg:px-16 xl:px-20">

        {/* Brand Logo */}
        <Link
          href="/"
          aria-label="Woman Alive home"
          className="group relative flex w-fit items-center"
        >
          <div className="relative flex h-[100px] w-[180px] items-center justify-center">

            {/* Decorative Wave */}
            <svg
              viewBox="0 0 180 100"
              fill="none"
              className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <path
                  key={`top-${i}`}
                  d={`M 12 ${45 + i * 2} C 48 ${5 + i * 2}, 125 ${5 + i * 2}, 166 ${43 + i * 2}`}
                  stroke="#d41467"
                  strokeWidth="0.8"
                  opacity={0.2 + i * 0.045}
                  className="transition-opacity duration-500 group-hover:opacity-100"
                />
              ))}

              {Array.from({ length: 9 }).map((_, i) => (
                <path
                  key={`bottom-${i}`}
                  d={`M 12 ${55 + i * 2} C 48 ${95 + i * 2}, 125 ${95 + i * 2}, 166 ${57 + i * 2}`}
                  stroke="#d41467"
                  strokeWidth="0.8"
                  opacity={0.2 + i * 0.045}
                  className="transition-opacity duration-500 group-hover:opacity-100"
                />
              ))}
            </svg>

            {/* Logo Text */}
            <span className="relative z-10 whitespace-nowrap font-modern text-[16px] tracking-[-0.6px] text-[#f4f0e8]">
              woman
              <span className="ml-1 font-editorial text-[19px] font-semibold tracking-[0.5px] text-[#d41467]">
                ( ALIVE! )
              </span>
            </span>
          </div>
        </Link>

        {/* Closing Thought */}
        <div className="flex flex-col gap-2 md:ml-auto md:mr-12">
          <p className="font-editorial text-2xl italic text-[#f4f0e8]/80 sm:text-3xl">
            Never the same woman twice.
          </p>

          <p className="font-modern text-[9px] uppercase tracking-[0.2em] text-white/35">
            THINK DIFFERENTLY. CREATE DIFFERENT CONTEXT.
          </p>
        </div>

        {/* Inquiry Navigation */}
        <Link
          href="#inquery"
          className="group flex w-fit items-center gap-3 transition-all duration-300"
        >
          <span className="font-editorial text-2xl text-[#d41467] transition-transform duration-300 group-hover:-translate-x-1">
            (
          </span>

          <span className="font-modern border-b border-[#f4df00]/60 pb-1 text-sm tracking-[0.04em] text-[#f4df00] transition-colors duration-300 group-hover:border-[#d41467] group-hover:text-[#d41467] sm:text-base">
            the inQUERY way
          </span>

          <span className="font-editorial text-2xl text-[#d41467] transition-transform duration-300 group-hover:translate-x-1">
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
