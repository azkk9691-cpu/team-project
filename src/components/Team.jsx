// Ismlar va lavozimlarni haqiqiy jamoa a'zolari bilan almashtiring.
// Rasm qo'shmoqchi bo'lsangiz: { ..., photo: '/team/ali.jpg' } deb yozing.
const team = [
  { name: 'Team Member', role: 'Founder & Head Perfumer' },
  { name: 'Team Member', role: 'Creative Director' },
  { name: 'Team Member', role: 'Fragrance Consultant' },
  { name: 'Team Member', role: 'Customer Experience' },
]

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function Team() {
  return (
    <section className="w-full bg-[#141414] px-6 py-16">
      <div className="mx-auto max-w-[1000px]">
        <h2 className="font-heading text-center text-2xl font-normal text-[#c4623a] md:text-[26px]">
          Meet Our Team
        </h2>
        <p className="font-body mx-auto mt-4 max-w-[520px] text-center text-[14px] font-light leading-[1.6] text-white/80">
          The people behind Local Face Perfumes: perfume lovers who are always
          ready to guide you to your signature scent.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
          {team.map((m, i) => (
            <div key={i} className="text-center">
              {m.photo ? (
                <img
                  src={m.photo}
                  alt={m.name}
                  className="mx-auto h-28 w-28 rounded-full object-cover"
                />
              ) : (
                <div className="font-heading mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-[#c4623a]/50 bg-gradient-to-br from-[#2a1d17] to-[#0f0f0f] text-2xl text-[#c4623a]">
                  {initials(m.name)}
                </div>
              )}
              <h3 className="font-body mt-4 text-[15px] font-semibold text-white">
                {m.name}
              </h3>
              <p className="font-body mt-1 text-[13px] font-light text-white/70">
                {m.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
