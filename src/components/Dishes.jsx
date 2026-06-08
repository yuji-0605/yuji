const dishes = [
  {
    name: '北京烤鸭',
    origin: '京菜',
    desc: '皮脆肉嫩，色泽红润。以果木炭火烤制，配以薄饼、葱丝、甜面酱，卷而食之，唇齿留香。',
    emoji: '🦆',
  },
  {
    name: '麻婆豆腐',
    origin: '川菜',
    desc: '麻辣鲜香，嫩烫酥整。豆腐嫩滑如凝脂，牛肉末酥香，花椒与辣椒在口中碰撞出火热的激情。',
    emoji: '🌶️',
  },
  {
    name: '东坡肉',
    origin: '浙菜',
    desc: '色泽红亮，肥而不腻。以文火慢炖数时，五花肉入口即化，苏东坡笔下的"慢著火，少著水"便是秘诀。',
    emoji: '🥩',
  },
  {
    name: '佛跳墙',
    origin: '闽菜',
    desc: '坛启荤香飘四邻，佛闻弃禅跳墙来。鲍鱼、海参、干贝等山珍海味共冶一炉，浓香四溢。',
    emoji: '🏮',
  },
  {
    name: '清蒸鲈鱼',
    origin: '粤菜',
    desc: '原汁原味，鲜嫩无比。仅以葱姜去腥，酱油提鲜，最大程度保留鱼肉的本真之味。',
    emoji: '🐟',
  },
  {
    name: '兰州拉面',
    origin: '西北',
    desc: '一清二白三红四绿五黄。清汤鲜美，萝卜白净，辣油红亮，蒜苗翠绿，面条黄亮筋道。',
    emoji: '🍜',
  },
]

export default function Dishes() {
  return (
    <section
      id="dishes"
      className="relative py-28 px-6 md:px-16 lg:px-24"
    >
      {/* Decorative background text */}
      <div className="absolute inset-0 flex items-start justify-center pointer-events-none select-none overflow-hidden mt-20">
        <span className="text-[12rem] md:text-[18rem] font-black text-gold/[0.035] leading-none tracking-[0.75em]">
          味
        </span>
      </div>

      {/* Section header */}
      <div className="relative max-w-6xl mx-auto mb-24">
        <p className="text-xs md:text-sm tracking-[0.65em] text-gold/62 uppercase mb-4">
          Signature Dishes
        </p>
        <h2 className="text-4xl md:text-6xl font-black text-cream tracking-[0.28em] mb-8">
          传世<span className="text-gold-light">佳肴</span>
        </h2>
        <div className="w-20 h-px bg-gold/55 mb-8" />
        <p className="max-w-4xl text-base md:text-xl leading-[1.8] md:leading-[2.25] text-cream-dim/88 tracking-[0.14em]">
          那些穿越时光的经典味道，<br className="hidden md:block" />
          每一道都承载着一方水土的记忆与智慧。
        </p>
      </div>

      {/* Dishes grid */}
      <div className="relative max-w-6xl mx-auto grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {dishes.map((item) => (
          <div
            key={item.name}
            className="group p-8 border border-gold/18 bg-gold/[0.035] hover:bg-gold/10 transition duration-500 flex flex-col"
          >
            {/* Emoji decoration */}
            <span className="text-4xl mb-4 block opacity-55 group-hover:opacity-100 transition duration-500">
              {item.emoji}
            </span>

            <h3 className="text-xl md:text-2xl font-semibold text-cream tracking-[0.14em] mb-2">
              {item.name}
            </h3>
            <span className="text-xs tracking-[0.45em] text-gold/55 uppercase mb-4 block">
              {item.origin}
            </span>

            <p className="text-sm md:text-base leading-[1.8] text-cream-dim/88 tracking-[0.14em] flex-1">
              {item.desc}
            </p>

            {/* Bottom border accent */}
            <div className="mt-6 pt-4 border-t border-gold/18 group-hover:border-gold/55 transition duration-500">
              <span className="text-[10px] tracking-[0.35em] text-gold/55 uppercase">
                — 经典传承
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
