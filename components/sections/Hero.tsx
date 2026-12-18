
export default function Hero() {
  return (
    <section
      id="home"
      className="grain-overlay relative flex min-h-[calc(100svh-68px)] items-end justify-center overflow-hidden bg-[#111111] sm:min-h-[calc(100svh-76px)]"
    >

      {/* Background Image */}
      <div
        className="absolute inset-0 scale-[1.02] bg-cover bg-[center_35%] transition-transform duration-[2000ms] ease-out"
        style={{
          backgroundImage: "url('/images/hero-woman.webp')",
        }}
      />

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />

      {/* Hero Content */}
      <div className="relative z-10 mb-[12vh] w-full px-5 text-center md:mb-[10vh]">

        {/* Heading */}
        <h1 className="animate-reveal flex flex-wrap items-center justify-center gap-x-1 text-[clamp(3.5rem,10vw,9rem)] leading-[0.95] tracking-[-0.055em] sm:gap-x-3">

          <span className="font-modern font-extralight text-[#f4f0e8]">
            woman
          </span>

          <span className="font-modern font-extralight text-[#d41467]">
            (
          </span>

          <span className="font-editorial font-medium tracking-[-0.025em] text-[#f4f0e8]">
            ALIVE!
          </span>

          <span className="font-modern font-extralight text-[#d41467]">
            )
          </span>

        </h1>

        {/* Subtitle */}
        <p className="animate-reveal animate-reveal-delay-1 mt-7 text-[9px] font-medium tracking-[0.25em] text-white/80 sm:text-xs md:text-sm md:tracking-[0.35em]">
          NEVER THE ONE YOU MET LAST TIME
        </p>

      </div>

      {/* Bottom Scroll Indicator */}
      <a
        href="#context"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[8px] tracking-[0.25em] text-white/55 transition-colors hover:text-[#f4df00]"
      >
        <span>SCROLL TO EXPLORE</span>

        <span className="h-8 w-px bg-gradient-to-b from-[#d41467] to-transparent" />
      </a>

    </section>
  );
}
