export default function Hero() {
    return (
      <section className="relative flex min-h-[calc(100svh-72px)] items-end justify-center overflow-hidden">
  
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-woman.webp')",
          }}
        />
  
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35" />
  
        {/* Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/5" />
  
        {/* Hero Content */}
        <div className="relative z-10 mb-[8%] w-full px-4 text-center">
  
          {/* Main Heading */}
          <h1 className="flex flex-wrap items-center justify-center gap-x-3 text-5xl font-light tracking-tight sm:text-7xl md:gap-x-6 md:text-8xl lg:text-[130px]">
  
            <span className="font-sans font-extralight tracking-tight">
              woman
            </span>
  
            <span className="font-sans font-extralight text-[#d41467]">
              (
            </span>
  
            <span className="font-serif font-medium tracking-tight">
              ALIVE!
            </span>
  
            <span className="font-sans font-extralight text-[#d41467]">
              )
            </span>
          </h1>
  
          {/* Subtitle */}
          <p className="mt-5 text-[10px] font-medium tracking-[0.25em] text-white sm:text-xs md:text-sm md:tracking-[0.3em]">
            NEVER THE ONE YOU MET LAST TIME
          </p>
        </div>
      </section>
    );
  }
  