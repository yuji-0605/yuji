const principles = [
  {
    title: '色',
    subtitle: '视觉之艺',
    desc: '菜肴的色彩搭配如画卷般讲究，红绿相间、黄白相映，未入口先醉心。',
  },
  {
    title: '香',
    subtitle: '嗅觉之韵',
    desc: '锅气升腾，香气四溢。葱姜蒜椒的碰撞，是千年厨房里的交响乐章。',
  },
  {
    title: '味',
    subtitle: '味觉之魂',
    desc: '五味调和，百味纷呈。酸甘苦辛咸，在舌尖上演绎人生的况味。',
  },
  {
    title: '形',
    subtitle: '造型之美',
    desc: '精雕细琢，巧夺天工。每一道菜都是一件可以品尝的艺术品。',
  },
  {
    title: '器',
    subtitle: '器皿之雅',
    desc: '美食配美器，相得益彰。从青花瓷到紫砂壶，器物承载着饮食的仪式感。',
  },
  {
    title: '养',
    subtitle: '养生之道',
    desc: '药食同源，食补合一。顺应四时，调和阴阳，吃出健康与智慧。',
  },
]

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative py-28 px-6 md:px-16 lg:px-24"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(209,170,37,0.18)_0%,rgba(185,150,35,0.09)_34%,transparent_68%)] pointer-events-none" />

      {/* Section header */}
      <div className="relative max-w-6xl mx-auto mb-24">
        <p className="text-xs md:text-sm tracking-[0.65em] text-gold/62 uppercase mb-4">
          Philosophy
        </p>
        <h2 className="text-4xl md:text-6xl font-black text-cream tracking-[0.28em] mb-8">
          饮食<span className="text-gold-light">之道</span>
        </h2>
        <div className="w-20 h-px bg-gold/55 mb-8" />
        <p className="max-w-4xl text-base md:text-xl leading-[1.8] md:leading-[2.25] text-cream-dim/88 tracking-[0.14em]">
          中华饮食讲究<span className="text-gold-light">"色香味形器养"</span>六者统一。
          每一味食材、每一道工序，都蕴含着祖先对自然的敬畏与对生活的热爱。
          食不在饱，而在品；味不在浓，而在韵。
        </p>
      </div>

      {/* Principles grid */}
      <div className="relative max-w-6xl mx-auto grid gap-5 md:grid-cols-2">
        {principles.map((item) => (
          <div
            key={item.title}
            className="group p-8 border border-gold/18 bg-gold/[0.035] hover:bg-gold/10 transition duration-500"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl md:text-5xl font-black text-gold/20 group-hover:text-gold/55 transition duration-500 leading-none">
                {item.title}
              </span>
              <div className="flex-1">
                <span className="text-xs tracking-[0.45em] text-gold/55 uppercase">
                  {item.subtitle}
                </span>
                <p className="mt-3 text-base md:text-lg leading-[1.65] text-cream-dim/88 tracking-[0.14em]">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
