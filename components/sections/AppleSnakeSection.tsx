
import Image from "next/image";

export default function AppleSnakeSection() {
  return (
    <section className="group relative flex min-h-[90svh] w-full items-end overflow-hidden bg-[#111111] md:min-h-screen">

      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/apple-snake-bg.webp"
          alt="An apple and snake representing transformation and new perspectives"
          fill
          sizes="100vw"
          className="object-cover object-center transition-transform duration-[2000ms] ease-out group-hover:scale-[1.035]"
        />
      </div>

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

      {/* Side Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/10" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-col px-6 pb-16 pt-28 sm:px-10 sm:pb-20 md:px-14 md:pb-28 lg:px-20">

        {/* Editorial Section Label */}
        <div className="mb-auto flex items-center gap-3">
          <span className="h-px w-8 bg-[#d41467]" />

          <span className="font-modern text-[9px] font-medium tracking-[0.25em] text-white/65 sm:text-[10px]">
            A DIFFERENT PERSPECTIVE / 02
          </span>
        </div>

        {/* Main Content */}
        <div className="mt-40 flex flex-col justify-between gap-12 lg:mt-56 lg:flex-row lg:items-end lg:gap-10">

          {/* Left Content */}
          <div className="max-w-4xl">

            {/* Crossed Out Statement */}
            <p className="mb-5 inline-block font-modern text-[10px] font-medium uppercase tracking-[0.22em] text-white/65 line-through decoration-[#d41467] decoration-[2px] sm:text-xs md:mb-7 md:text-sm">
              She ate the apple.
            </p>

            {/* Main Heading */}
            <h2 className="font-editorial text-[clamp(3rem,7.5vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#f4f0e8]">
              then devoured
              <br />

              <span className="italic text-[#f4f0e8]">
                the snake.
              </span>
            </h2>

          </div>

          {/* Right Content */}
          <div className="flex items-center gap-4 self-start lg:mb-2 lg:gap-6 lg:self-end">

            {/* Ampersand */}
            <span
              className="font-editorial text-[90px] font-medium leading-[0.7] text-[#d41467] sm:text-[110px] lg:text-[140px]"
              aria-hidden="true"
            >
              &
            </span>

            {/* CTA */}
            <a
              href="#context"
              className="group/link flex items-center gap-4 border-b border-[#d41467]/70 pb-3 font-modern text-sm font-light tracking-wide text-white/90 transition-all duration-300 hover:border-[#f4df00] hover:text-[#f4df00] sm:text-base md:text-lg"
            >
              <span>a context she became</span>

              <span className="inline-block text-[#d41467] transition-transform duration-300 group-hover/link:translate-x-2 group-hover/link:text-[#f4df00]">
                →
              </span>
            </a>

          </div>
        </div>

        {/* Bottom Editorial Details */}
        <div className="mt-16 flex items-center justify-between border-t border-white/20 pt-5 md:mt-24">

          <p className="font-modern text-[8px] tracking-[0.2em] text-white/45 sm:text-[9px]">
            WOMAN (ALIVE!)
          </p>

          <p className="font-modern text-[8px] tracking-[0.2em] text-white/45 sm:text-[9px]">
            TRANSFORMATION IS A CHOICE.
          </p>

        </div>

      </div>
    </section>
  );
}
