export default function CallToAction() {
  return (
    <section className="w-full bg-gradient-to-b from-[#141414] to-[#0a0a0a] px-6 py-20">
      <div className="mx-auto max-w-[620px] text-center">
        <h2 className="font-heading text-2xl font-normal text-white md:text-[30px]">
          Find the scent that tells your story
        </h2>
        <p className="font-body mt-4 text-[14px] font-light leading-[1.6] text-white/80">
          Explore our collection and discover fragrances inspired by cultures
          from around the world.
        </p>
        <a
          href="#"
          className="font-body mt-8 inline-block rounded-full bg-[#c4623a] px-8 py-3 text-[14px] font-medium text-white transition hover:bg-[#d97748] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c4623a] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          Explore Collection
        </a>
      </div>
    </section>
  )
}
