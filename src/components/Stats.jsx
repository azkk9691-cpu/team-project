import CountUp from './CountUp'

// Raqamlarni o'zingizning haqiqiy ma'lumotlaringizga almashtiring
const stats = [
  { end: 40, suffix: '+', label: 'Regions explored' },
  { end: 120, suffix: '+', label: 'Unique fragrances' },
  { end: 15, suffix: 'K+', label: 'Happy customers' },
  { end: 8, suffix: '', label: 'Years of passion' },
]

export default function Stats() {
  return (
    <section className="w-full bg-[#0a0a0a] px-6 py-16">
      <div className="mx-auto grid max-w-[1000px] grid-cols-2 gap-y-10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-heading text-4xl font-normal text-[#c4623a] md:text-5xl">
              <CountUp end={s.end} suffix={s.suffix} />
            </div>
            <p className="font-body mt-2 text-[13px] font-light uppercase tracking-[0.15em] text-white/70">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
