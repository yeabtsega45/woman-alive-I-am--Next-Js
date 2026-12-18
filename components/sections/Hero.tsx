import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-end justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-woman.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center motion-safe:animate-drift"
        />
      </div>

      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-black/20 to-black/25" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />

      <div className="relative z-10 mb-[9%] w-full px-4 text-center">
        <h1 className="flex animate-rise flex-col items-center justify-center gap-y-1 text-[clamp(3.25rem,15vw,4.75rem)] leading-[0.88] font-light tracking-tight text-cream sm:flex-row sm:gap-x-3 sm:text-6xl md:gap-x-5 md:text-7xl lg:text-8xl xl:text-[118px]">
          <span className="font-sans font-extralight">woman</span>
          <span className="flex items-baseline">
            <span className="font-sans font-extralight text-alive">(</span>
            <span className="mx-[0.08em] font-serif font-medium tracking-[-0.03em]">
              ALIVE!
            </span>
            <span className="font-sans font-extralight text-alive">)</span>
          </span>
        </h1>

        <div
          className="mt-6 flex animate-rise items-center justify-center gap-4"
          style={{ animationDelay: "180ms" }}
        >
          <span className="h-px w-8 bg-inquiry/90 sm:w-12" />
          <p className="text-[10px] font-medium tracking-[0.28em] text-cream sm:text-xs md:text-sm md:tracking-[0.34em]">
            NEVER THE ONE YOU MET LAST TIME
          </p>
          <span className="h-px w-8 bg-inquiry/90 sm:w-12" />
        </div>
      </div>

      <a
        href="#context"
        aria-label="Scroll to context"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center sm:flex"
      >
        <span className="block h-14 w-px origin-top bg-gradient-to-b from-cream/10 via-cream to-alive motion-safe:animate-cue" />
      </a>
    </section>
  );
}
