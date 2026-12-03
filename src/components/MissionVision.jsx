const items = [
  {
    title: 'Our Mission',
    text: 'To make authentic, locally-inspired fragrances accessible to everyone, and to help each person find a scent that tells their own story.',
    icon: (
      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.1 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
    ),
  },
  {
    title: 'Our Vision',
    text: 'A world where perfumery connects cultures, where every bottle carries the heritage, landscapes and traditions of the place it comes from.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
      </>
    ),
  },
  {
    title: 'Our Values',
    text: 'Authenticity, craftsmanship and respect: for the cultures that inspire us, for the people who make our perfumes, and for the people who wear them.',
    icon: (
      <path d="M12 21s-7.5-4.6-9.5-9.2C1.3 8.6 3.2 5 6.6 5c2 0 3.5 1.1 5.4 3.2C13.9 6.1 15.4 5 17.4 5c3.4 0 5.3 3.6 4.1 6.8C19.5 16.4 12 21 12 21z" />
    ),
  },
]

export default function MissionVision() {
  return (
    <section className="w-full bg-gradient-to-b from-[#0a0a0a] to-[#141414] px-6 py-16">
      <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-[#c4623a]/60 hover:bg-white/[0.06]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-9 w-9 fill-none stroke-[#c4623a]"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {item.icon}
            </svg>
            <h3 className="font-heading mt-5 text-xl font-normal text-white">
              {item.title}
            </h3>
            <p className="font-body mt-3 text-[14px] font-light leading-[1.6] text-white/80">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
