export default function Navbar() {
    return (
      <header className="relative z-20 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#111111] px-6 md:px-14">
  
        {/* Left */}
        <div className="font-serif text-sm tracking-wide text-white/80 md:text-base">
          the most interesting
        </div>
  
        {/* Center Brand */}
        <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-sm md:text-base">
          <span className="font-light">woman</span>
          <span className="mx-1 font-semibold text-[#d41467]">(</span>
          <span className="font-serif font-semibold">ALIVE!</span>
          <span className="font-semibold text-[#d41467]">)</span>
        </div>
  
        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 text-xs tracking-wider text-white/75 md:flex">
          <a href="#context" className="transition-colors hover:text-[#d41467]">
            CONTEXT CREATOR
          </a>
  
          <a href="#iam" className="transition-colors hover:text-[#d41467]">
            iAM
          </a>
  
          <a href="#you" className="transition-colors hover:text-[#d41467]">
            YOU
          </a>
        </nav>
  
        {/* Mobile Navigation */}
        <button
          aria-label="Open navigation"
          className="ml-auto text-xs tracking-widest md:hidden"
        >
          MENU
        </button>
      </header>
    );
  }
  