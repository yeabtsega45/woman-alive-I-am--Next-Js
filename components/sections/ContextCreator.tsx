
const phrases = [
    {
      text: "the most interesting*",
      color: "text-[#f4df00]",
      alignment: "text-left ml-0",
    },
    {
      text: "woman ( ALIVE! )",
      color: "text-[#d41467]",
      alignment: "text-left ml-[8%]",
    },
    {
      text: "creates growth context",
      color: "text-white",
      alignment: "text-left ml-[17%]",
    },
    {
      text: "through story + system design.",
      color: "text-white",
      alignment: "text-left ml-[24%]",
    },
    {
      text: "& the knew lens",
      color: "text-[#d41467]",
      alignment: "text-left ml-[31%]",
    },
    {
      text: "reforms the iAM.",
      color: "text-white",
      alignment: "text-left ml-[39%]",
    },
    {
      text: "so the right people see you.",
      color: "text-[#f4df00]",
      alignment: "text-left ml-[46%]",
    },
  ];
  
  export default function ContextCreator() {
    return (
      <section
        id="context"
        className="min-h-screen bg-[#111111] px-6 py-20 text-white md:px-12 md:py-24 lg:px-16"
      >
        <div className="mx-auto flex min-h-[calc(100vh-176px)] max-w-[1350px] flex-col justify-between">
  
          {/* Main Typography */}
          <div className="flex flex-col gap-3 md:gap-4 lg:gap-5">
  
            {phrases.map((phrase, index) => (
              <div
                key={index}
                className={`${phrase.alignment} ${phrase.color} w-fit max-w-full font-serif text-[clamp(1.8rem,4.5vw,3.5rem)] leading-[1.2]`}
              >
                <span className="decoration-[#d41467] decoration-[1px] underline underline-offset-[5px] md:underline-offset-[7px]">
                  {phrase.text}
                </span>
              </div>
            ))}
  
          </div>
  
          {/* Footer Note */}
          <div className="mt-20 flex items-center gap-2 text-[9px] font-medium tracking-[0.2em] text-white/65 sm:text-[10px] md:text-xs md:tracking-[0.22em]">
  
            <span className="text-[#f4df00]">*</span>
  
            <p>
              EACH PHRASE IS A PORTAL. CHOOSE CAREFULLY. WORDS SHAPE BACK.
            </p>
  
          </div>
  
        </div>
      </section>
    );
  }
  