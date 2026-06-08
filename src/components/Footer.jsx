export default function Footer() {
  return (
    <footer className="relative border-t border-gold/18 mt-20">
      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-b from-transparent via-gold/45 to-transparent opacity-50" />

      <div className="max-w-6xl mx-auto px-6 md:px-16 lg:px-24 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <span className="text-xl font-black tracking-[0.3em] text-gold-light uppercase">
              饮食时代
            </span>
            <p className="mt-4 text-sm leading-[1.8] text-cream-dim/88 tracking-[0.14em]">
              品味千年食文化<br />
              传承中华饮食智慧
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.45em] text-gold/62 uppercase mb-6">
              探索
            </h4>
            <ul className="space-y-4">
              {[
                { label: '饮食之道', href: '#philosophy' },
                { label: '八大菜系', href: '#cuisines' },
                { label: '千年食史', href: '#timeline' },
                { label: '传世佳肴', href: '#dishes' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm tracking-[0.22em] text-cream-dim/88 hover:text-gold-light transition duration-500 uppercase"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quote */}
          <div>
            <h4 className="text-xs tracking-[0.45em] text-gold/62 uppercase mb-6">
              经典语录
            </h4>
            <div className="border-l-2 border-gold/55 pl-8">
              <p className="text-base italic leading-[1.8] text-cream-dim/88 tracking-[0.14em]">
                "民以食为天"
              </p>
              <p className="text-xs tracking-[0.35em] text-gold/55 uppercase mt-2">
                — 《史记·郦生陆贾列传》
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-gold/18 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs tracking-[0.35em] text-gold/55 uppercase">
            © 2026 饮食时代 · 品味千年食文化
          </p>
          <p className="text-xs tracking-[0.35em] text-gold/55 uppercase">
            用味蕾感受文明
          </p>
        </div>
      </div>
    </footer>
  )
}
