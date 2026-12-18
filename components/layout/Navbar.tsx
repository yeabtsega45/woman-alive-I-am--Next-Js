
const navLinks = [
  { label: "CONTEXT CREATOR", href: "#context" },
  { label: "iAM", href: "#iam" },
  { label: "YOU", href: "#you" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#111111]/90 backdrop-blur-xl">

      <div className="mx-auto max-w-[1800px] px-6 md:px-12">

        {/* Main Navigation */}
        <div className="relative flex h-[68px] items-center justify-between sm:h-[76px]">

          {/* Left */}
          <a
            href="#home"
            className="hidden font-editorial text-lg text-white/65 transition-colors hover:text-[#f4df00] sm:block"
          >
            the most interesting
            <span className="text-[#f4df00]">*</span>
          </a>

          {/* Center Brand */}
          <a
            href="#home"
            className="font-editorial text-lg tracking-wide sm:absolute sm:left-1/2 sm:-translate-x-1/2 md:text-xl"
          >
            <span className="text-white">woman </span>
            <span className="text-[#d41467]">(</span>
            <span className="text-white">ALIVE!</span>
            <span className="text-[#d41467]">)</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[10px] font-medium tracking-[0.15em] text-white/65 transition-colors hover:text-white md:text-xs"
              >
                {link.label}

                <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#d41467] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex justify-center gap-7 pb-4 sm:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[9px] tracking-[0.13em] text-white/65 transition-colors hover:text-[#d41467]"
            >
              {link.label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  );
}
