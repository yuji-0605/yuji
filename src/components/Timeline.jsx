const eras = [
  {
    period: '史前 · 火之始',
    year: '约170万年前',
    title: '钻木取火，熟食之始',
    desc: '元谋人、北京人开始使用火烤制食物，人类从生食走向熟食，开启了饮食文明的序幕。',
  },
  {
    period: '周秦 · 礼食制',
    year: '约3000年前',
    title: '食礼诞生，五味初成',
    desc: '《周礼》记载了最早的饮食制度，"五味调和"理念萌芽。醋、酱等调味品开始出现。',
  },
  {
    period: '汉唐 · 盛世宴',
    year: '公元前202–907年',
    title: '丝路飘香，万国来朝',
    desc: '张骞出使西域带回葡萄、胡桃、苜蓿等食材。唐代"烧尾宴"极尽奢华，饮食文化达到高峰。',
  },
  {
    period: '宋元 · 市井味',
    year: '960–1368年',
    title: '夜市喧嚣，美食普及',
    desc: '《清明上河图》中酒楼茶肆林立。宋代市民饮食空前繁荣，火锅原型"拨霞供"出现。',
  },
  {
    period: '明清 · 集大成',
    year: '1368–1912年',
    title: '菜系成型，御膳精粹',
    desc: '八大菜系基本定型。满汉全席将中国饮食推向极致。袁枚《随园食单》系统总结烹饪理论。',
  },
  {
    period: '近现代 · 新食尚',
    year: '1912年至今',
    title: '中西合璧，创新无界',
    desc: '传统与创新交融，中餐走向世界。分子料理、融合菜等新形式不断涌现，饮食文化焕发新生。',
  },
]

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="relative py-28 px-6 md:px-16 lg:px-24"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(185,150,35,0.13),rgba(7,6,3,0.45)_32%,rgba(4,3,2,0.98)_76%)] pointer-events-none" />

      {/* Section header */}
      <div className="relative max-w-6xl mx-auto mb-24">
        <p className="text-xs md:text-sm tracking-[0.65em] text-gold/62 uppercase mb-4">
          Culinary History
        </p>
        <h2 className="text-4xl md:text-6xl font-black text-cream tracking-[0.28em] mb-8">
          千年<span className="text-gold-light">食史</span>
        </h2>
        <div className="w-20 h-px bg-gold/55 mb-8" />
        <p className="max-w-4xl text-base md:text-xl leading-[1.8] md:leading-[2.25] text-cream-dim/88 tracking-[0.14em]">
          一部中华饮食史，就是半部华夏文明史。
          从茹毛饮血到满汉全席，这条味觉之路走了上万年。
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto">
        {/* Center line (desktop) */}
        <div className="hidden md:block absolute top-0 left-1/2 w-px h-full bg-gold/20 -translate-x-1/2" />

        {eras.map((item, index) => (
          <div
            key={item.period}
            className={`relative flex items-start gap-8 md:gap-16 mb-16 last:mb-0 ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            {/* Dot on timeline (desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 w-4 h-4 rounded-full border-2 border-gold bg-dark -translate-x-1/2 z-10" />

            {/* Content */}
            <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
              <div className="p-7 border border-gold/18 bg-gold/[0.035] hover:bg-gold/10 transition duration-500">
                <span className="text-xs tracking-[0.45em] text-gold/55 uppercase">
                  {item.period}
                </span>
                <span className="block text-[10px] tracking-[0.38em] text-gold/55 uppercase mt-1">
                  {item.year}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-cream tracking-[0.14em] mt-4 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base leading-[1.8] text-cream-dim/88 tracking-[0.14em]">
                  {item.desc}
                </p>
              </div>
            </div>

            {/* Spacer for alternating layout */}
            <div className="hidden md:block flex-1" />
          </div>
        ))}
      </div>
    </section>
  )
}
