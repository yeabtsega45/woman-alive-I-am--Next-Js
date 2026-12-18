
import Image from "next/image";

export default function StoryRewriteSection() {
  return (
    <section className="group relative flex min-h-[90svh] w-full items-end overflow-hidden bg-[#111111] md:min-h-screen">

      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/story-rewrite-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]"
        />
      </div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-black/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-12 px-6 pb-16 sm:px-10 md:pb-24 lg:flex-row lg:items-end lg:px-16 xl:px-20">

        {/* Left Content */}
        <div className="max-w-3xl animate-reveal-up">

          <p className="font-modern mb-5 inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 line-through decoration-[#d41467] decoration-[2px] sm:text-xs">
            She was told to sit down.
          </p>

          <h2 className="font-editorial text-4xl font-medium leading-[1.02] tracking-[-0.025em] text-[#f4f0e8] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px]">
            so she rewrote
            <br />
            <span className="italic text-[#f4f0e8]">
              the story.
            </span>
          </h2>

        </div>

        {/* Right Content */}
        <div className="flex items-center gap-4 self-start lg:self-end lg:gap-6">

          {/* Ampersand */}
          <span
            className="font-editorial text-[90px] font-medium leading-[0.7] text-[#d41467] sm:text-[115px] lg:text-[145px]"
            aria-hidden="true"
          >
            &
          </span>

          {/* Navigation Link */}
          <a
            href="#most-interesting"
            className="font-modern group/link flex items-center gap-3 border-b border-[#d41467] pb-2 text-sm text-[#f4f0e8] transition-colors duration-300 hover:text-[#d41467] sm:text-base lg:text-xl"
          >
            <span>the most interesting</span>

            <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-2">
              →
            </span>
          </a>

        </div>
      </div>

      {/* Editorial Footer */}
      <div className="font-modern absolute bottom-5 left-6 right-6 z-10 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-white/50 sm:left-10 sm:right-10 md:bottom-7 lg:left-16 lg:right-16">
        <span>WOMAN (ALIVE!)</span>
        <span>EVERY STORY CAN BE REWRITTEN.</span>
      </div>

    </section>
  );
}
