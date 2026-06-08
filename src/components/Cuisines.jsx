const cuisines = [
  {
    name: '鲁 菜',
    region: '山东',
    desc: '咸鲜为主，火候精湛。葱烧海参、九转大肠，宫廷菜的底蕴。',
    accent: '#b99623',
  },
  {
    name: '川 菜',
    region: '四川',
    desc: '麻辣鲜香，百菜百味。麻婆豆腐、宫保鸡丁，火遍全球的味觉风暴。',
    accent: '#c0392b',
  },
  {
    name: '粤 菜',
    region: '广东',
    desc: '清鲜爽嫩，原汁原味。白切鸡、叉烧肉，食在广州的美名远扬。',
    accent: '#d4a017',
  },
  {
    name: '苏 菜',
    region: '江苏',
    desc: '刀工精细，口味平和。狮子头、松鼠桂鱼，淮扬风雅的极致体现。',
    accent: '#8e7cc3',
  },
  {
    name: '浙 菜',
    region: '浙江',
    desc: '清新爽口，鲜美滑嫩。西湖醋鱼、东坡肉，文人墨客的最爱。',
    accent: '#3d85c6',
  },
  {
    name: '闽 菜',
    region: '福建',
    desc: '鲜香清淡，汤菜考究。佛跳墙、荔枝肉，山海交融的味觉奇迹。',
    accent: '#6aa84f',
  },
  {
    name: '湘 菜',
    region: '湖南',
    desc: '香辣浓郁，腊味飘香。剁椒鱼头、腊味合蒸，无辣不欢的酣畅淋漓。',
    accent: '#cc4125',
  },
  {
    name: '徽 菜',
    region: '安徽',
    desc: '重油重色，火候独到。臭鳜鱼、毛豆腐，化腐朽为神奇的味道。',
    accent: '#a64d79',
  },
]

export default function Cuisines() {
  return (
    <section
      id="cuisines"
      className="relative py-28 px-6 md:px-16 lg:px-24"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.08]" />

      {/* Section header */}
      <div className="relative max-w-6xl mx-auto mb-24">
        <p className="text-xs md:text-sm tracking-[0.65em] text-gold/62 uppercase mb-4">
          Eight Great Cuisines
        </p>
        <h2 className="text-4xl md:text-6xl font-black text-cream tracking-[0.28em] mb-8">
          八大<span className="text-gold-light">菜系</span>
        </h2>
        <div className="w-20 h-px bg-gold/55 mb-8" />
        <p className="max-w-4xl text-base md:text-xl leading-[1.8] md:leading-[2.25] text-cream-dim/88 tracking-[0.14em]">
          中国地大物博，因地理、气候、物产和文化的差异，
          形成了各具特色的<span className="text-gold-light">八大菜系</span>。
          每一种菜系，都是一方水土的味觉表达。
        </p>
      </div>

      {/* Cuisines grid */}
      <div className="relative max-w-6xl mx-auto grid gap-5 md:grid-cols-2">
        {cuisines.map((item) => (
          <div
            key={item.name}
            className="group relative p-8 border border-gold/18 bg-gold/[0.035] hover:bg-gold/10 transition duration-500 overflow-hidden"
          >
            {/* Accent bar */}
            <div
              className="absolute top-0 left-0 w-full h-px opacity-55 group-hover:opacity-100 transition duration-500"
              style={{ backgroundColor: item.accent }}
            />

            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl md:text-3xl font-black text-cream tracking-[0.22em]">
                  {item.name}
                </h3>
                <span className="text-xs tracking-[0.45em] text-gold/55 uppercase">
                  {item.region}
                </span>
              </div>
              <span
                className="text-5xl md:text-6xl font-black opacity-20 leading-none"
                style={{ color: item.accent }}
              >
                {item.region[0]}
              </span>
            </div>

            <p className="text-base leading-[1.8] text-cream-dim/88 tracking-[0.14em]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
