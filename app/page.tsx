export default function Home() {
  return (
    <div className=" min-h-screen w-full bg-[#0d0b18] flex items-center justify-center px-6 overflow-hidden">

      {/* Ambient orbs */}
      <div className="absolute -top-40 -left-28 w-[560px] h-[560px] rounded-full bg-purple-800/25 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-28 -right-20 w-[440px] h-[440px] rounded-full bg-pink-800/20 blur-[120px] pointer-events-none" />

      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(255,255,255,0.018) 80px, rgba(255,255,255,0.018) 81px)",
        }}
      />

      <div className="relative z-10 text-center max-w-lg w-full py-20">

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-3 mb-8">
          <div className="w-7 h-px bg-white/20" />
          <span className="text-[11px] text-white/30 uppercase tracking-[.14em]">
            Mood tracking
          </span>
          <div className="w-7 h-px bg-white/20" />
        </div>

        {/* Headline */}
        <h1 className="font-serif text-[clamp(48px,9vw,74px)] leading-[1.04] text-white font-normal mb-5 tracking-[-0.5px]">
          Mood<em className="italic text-purple-400">Snap</em>
        </h1>

        {/* Subtitle */}
        <p className="text-white/38 text-[15px] leading-[1.8] font-light max-w-[300px] mx-auto mb-11">
          Track your daily emotions and understand your mood patterns with ease.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">

          {/* Login */}
          <a
            href="/login"
            className="px-9 py-3.5 rounded bg-white text-[#0d0b18] font-medium text-sm tracking-[.01em] hover:opacity-90 hover:-translate-y-px transition-all duration-150"
          >
            Login
          </a>

          {/* Register */}
          <a
            href="/register"
            className="px-9 py-3.5 rounded border border-white/20 text-white/70 text-sm hover:border-white/40 hover:text-white hover:-translate-y-px transition-all duration-150"
          >
            Register
          </a>

        </div>

      </div>
    </div>
  );
}