const navItems = [
  { label: '首 页', href: '#hero' },
  { label: '饮食之道', href: '#philosophy' },
  { label: '八大菜系', href: '#cuisines' },
  { label: '千年食史', href: '#timeline' },
  { label: '传世佳肴', href: '#dishes' },
]

export default function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block fixed top-0 left-0 w-[292px] h-full z-50 bg-[#080703]/92 backdrop-blur-xl border-r border-gold/20">
        <div className="flex flex-col h-full px-8 py-10">
          {/* Logo */}
          <a href="#hero" className="mb-16">
            <span className="text-2xl font-black tracking-[0.3em] text-gold-light uppercase">
              饮食时代
            </span>
            <span className="block text-xs tracking-[0.5em] text-gold/55 uppercase mt-2">
              Diet Era
            </span>
          </a>

          {/* Navigation */}
          <nav className="flex-1">
            <ul className="space-y-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center gap-4 text-sm tracking-[0.35em] uppercase text-cream-dim/88 hover:text-gold-light transition duration-500"
                  >
                    <span className="w-px h-px flex-1 max-w-4 bg-gold/30 group-hover:bg-gold/55 transition duration-500" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom decoration */}
          <div className="border-t border-gold/20 pt-6">
            <p className="text-[10px] tracking-[0.45em] text-gold/55 uppercase">
              民以食为天
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[68] md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`md:hidden fixed top-0 left-0 w-[292px] h-full z-[69] bg-[#080703]/92 backdrop-blur-xl border-r border-gold/20 transition-transform duration-500 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full px-8 py-10">
          <a href="#hero" className="mb-14" onClick={() => setMenuOpen(false)}>
            <span className="text-2xl font-black tracking-[0.3em] text-gold-light uppercase">
              饮食时代
            </span>
            <span className="block text-xs tracking-[0.5em] text-gold/55 uppercase mt-2">
              Diet Era
            </span>
          </a>

          <nav className="flex-1">
            <ul className="space-y-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center gap-4 text-sm tracking-[0.35em] uppercase text-cream-dim/88 hover:text-gold-light transition duration-500"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="w-px h-px flex-1 max-w-4 bg-gold/30 group-hover:bg-gold/55 transition duration-500" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-gold/20 pt-6">
            <p className="text-[10px] tracking-[0.45em] text-gold/55 uppercase">
              民以食为天
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
