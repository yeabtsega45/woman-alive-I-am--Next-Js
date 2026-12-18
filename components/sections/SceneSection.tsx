import Image from "next/image";

type SceneSectionProps = {
  imageSrc: string;
  eyebrow: string;
  title: string;
  href: string;
  linkLabel: string;
  index: string;
  grayscale?: boolean;
  wash?: "bottom" | "left";
  priority?: boolean;
};

export default function SceneSection({
  imageSrc,
  eyebrow,
  title,
  href,
  linkLabel,
  index,
  grayscale = false,
  wash = "bottom",
  priority = false,
}: SceneSectionProps) {
  return (
    <section className="group relative flex min-h-screen w-full items-end overflow-hidden bg-ink">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={imageSrc}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          className={`object-cover object-center motion-safe:animate-drift ${
            grayscale ? "grayscale" : ""
          }`}
        />
      </div>

      <div className="absolute inset-0 bg-black/30 transition-colors duration-700 group-hover:bg-black/20" />

      {wash === "left" ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-12 px-6 pt-28 pb-16 sm:px-10 md:pb-20 lg:flex-row lg:items-end lg:px-16 xl:px-20">
        <div className="max-w-3xl animate-rise">
          <p className="mb-5 font-sans text-[10px] tracking-[0.42em] text-inquiry">
            {index}
          </p>

          <p className="mb-4 inline-block font-sans text-[12px] font-medium tracking-[0.2em] text-cream/90 uppercase line-through decoration-alive decoration-[2px] sm:text-sm">
            {eyebrow}
          </p>

          <h2 className="font-serif text-4xl leading-[1.02] font-medium tracking-[-0.03em] text-cream sm:text-5xl md:text-6xl lg:text-7xl xl:text-[4.6rem]">
            {title}
          </h2>
        </div>

        <div
          className="flex animate-rise items-end gap-4 self-start sm:gap-6 lg:self-end lg:gap-7"
          style={{ animationDelay: "160ms" }}
        >
          <span
            aria-hidden="true"
            className="font-serif text-[92px] leading-[0.7] font-medium text-alive drop-shadow-[0_0_28px_rgba(230,0,92,0.35)] sm:text-[120px] lg:text-[145px]"
          >
            &
          </span>

          <a
            href={href}
            className="group/link mb-2 flex items-center gap-3 pb-1 font-sans text-base text-cream transition-colors duration-300 hover:text-alive sm:text-lg lg:mb-4 lg:text-2xl"
          >
            <span className="border-b border-alive/90 pb-1">{linkLabel}</span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-alive/80 text-sm text-alive transition duration-300 group-hover/link:translate-x-1 group-hover/link:bg-alive group-hover/link:text-white">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
