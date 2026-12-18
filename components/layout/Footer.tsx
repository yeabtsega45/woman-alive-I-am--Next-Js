import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-white/15 bg-[#111111]">
      <div className="mx-auto flex min-h-[195px] w-full max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-20">

        {/* Logo */}
        <Link
          href="/"
          aria-label="Woman Alive home"
          className="group relative flex items-center"
        >
          <div className="relative flex h-[100px] w-[170px] items-center justify-center">

            {/* Decorative Wave */}
            <svg
              viewBox="0 0 180 100"
              fill="none"
              className="absolute inset-0 h-full w-full"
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

            {/* Logo Text */}
            <span
              className="relative z-10 whitespace-nowrap text-[17px] tracking-[-0.5px] text-white"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              woman
              <span
                className="ml-1 font-semibold tracking-[1px] text-[#E6005C]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                ( ALIVE! )
              </span>
            </span>
          </div>
        </Link>

        {/* Right Navigation */}
        <Link
          href="#inquery"
          className="group flex items-center gap-3 transition-opacity duration-300 hover:opacity-70"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <span className="text-2xl font-medium text-[#E6005C]">
            (
          </span>

          <span className="border-b border-[#E6D94A] pb-1 text-sm text-[#E6D94A] sm:text-base">
            the inQUERY way
          </span>

          <span className="text-2xl font-medium text-[#E6005C]">
            )
          </span>
        </Link>

      </div>
    </footer>
  );
}
