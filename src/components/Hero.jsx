export default function Hero({ setMenuOpen }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(185,150,35,0.14),transparent_36%)]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Decorative large text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[12rem] md:text-[18rem] lg:text-9xl font-black text-gold/10 leading-none tracking-[0.75em]">
          食
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-16">
        <p className="text-xs md:text-sm tracking-[0.65em] text-gold/62 uppercase mb-6">
          品味千年食文化
        </p>

        <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-cream leading-tight tracking-[0.22em] mb-8">
          饮食
          <span className="text-gold-light">时代</span>
        </h1>

        <p className="max-w-4xl mx-auto text-base md:text-xl leading-[1.8] md:leading-[2.25] text-cream-dim/88 tracking-[0.14em] mb-14">
          从远古的炊烟到现代的餐桌，<br className="hidden md:block" />
          每一道菜肴都是一段文明的记忆。
        </p>

        <div className="flex items-center justify-center gap-5">
          <a
            href="#philosophy"
            className="inline-flex items-center gap-3 px-8 py-4 border border-gold/55 bg-gold/10 text-gold-light text-sm tracking-[0.38em] uppercase hover:bg-gold/20 transition duration-500"
          >
            探索饮食之道
            <span className="text-base opacity-55">→</span>
          </a>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center gap-3 px-8 py-4 border border-gold/30 text-cream-dim/88 text-sm tracking-[0.38em] uppercase hover:bg-gold/5 transition duration-500"
            onClick={() => setMenuOpen(true)}
          >
            目 录
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-b from-transparent via-gold/45 to-transparent opacity-45" />
    </section>
  )
}
