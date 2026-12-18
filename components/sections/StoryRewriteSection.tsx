import Image from "next/image";

export default function StoryRewriteSection() {
  return (
    <section className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#111111]">

      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/story-rewrite-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Left and Bottom Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-black/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-12 px-6 pb-16 sm:px-10 md:pb-24 lg:flex-row lg:items-end lg:px-16 xl:px-20">

        {/* Left Content */}
        <div className="max-w-3xl">

          <p
            className="mb-4 inline-block text-[12px] font-medium uppercase tracking-[0.18em] text-white/90 line-through decoration-[#e6005c] decoration-[2px] sm:text-sm"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            She was told to sit down.
          </p>

          <h2
            className="text-4xl font-medium leading-[1.05] tracking-[-0.025em] text-[#f5f1e8] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[60px]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            so she rewrote the story.
          </h2>

        </div>

        {/* Right Content */}
        <div className="flex items-center gap-5 self-start lg:self-end lg:gap-7">

          {/* Ampersand */}
          <span
            className="text-[100px] font-medium leading-[0.7] text-[#e6005c] sm:text-[120px] lg:text-[145px]"
            style={{ fontFamily: "var(--font-cormorant)" }}
            aria-hidden="true"
          >
            &
          </span>

          {/* Navigation Link */}
          <a
            href="#most-interesting"
            className="group flex items-center gap-3 border-b border-[#e6005c] pb-2 text-base text-white transition-colors duration-300 hover:text-[#e6005c] sm:text-lg lg:text-2xl"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span>the most interesting</span>

            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </a>

        </div>
      </div>
    </section>
  );
}
