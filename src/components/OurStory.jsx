const features = [
  {
    title: 'Locally Inspired',
    text: 'Our perfumes are meticulously crafted to reflect the cultural heritage, traditions, and landscapes of various regions. From the vibrant streets of Marrakech to the serene cherry blossom gardens of Kyoto, each fragrance tells a unique story that resonates with its origin',
  },
  {
    title: 'High-Quality Ingredients',
    text: "We believe that the key to an extraordinary scent lies in the quality of ingredients. That's why we collaborate with expert perfumers who source the finest and ethically-sourced materials from around the world. We never compromise on the quality of our products, ensuring a long-lasting and luxurious experience.",
  },
  {
    title: 'Personalized Service',
    text: "We understand that choosing the perfect scent is a deeply personal experience. Our team of fragrance experts is always ready to assist you in finding a fragrance that complements your personality and style. Whether you're exploring new scents or seeking to rediscover an old favorite, we're here to guide you every step of the way.",
  },
]

export default function OurStory() {
  return (
    <section id="story" className="w-full bg-[#0a0a0a] text-white">
      {/* Our Story */}
      <div className="bg-gradient-to-b from-[#0a0a0a] to-[#101113] px-6 pb-24 pt-14">
        <div className="mx-auto max-w-[540px] text-center">
          <h2 className="font-heading text-2xl font-normal text-[#c4623a] md:text-[26px]">
            Our Story
          </h2>
          <p className="font-body mt-5 text-[13px] font-light leading-[1.55] text-white/85">
            Local Face Perfumes was founded by a group of perfume enthusiasts
            with a shared vision to create a haven for perfume lovers seeking
            authentic, locally-inspired fragrances. Inspired by the diversity
            and richness of cultures around the world, we set out on a journey
            to curate a collection of scents that capture the essence of each
            region. Our aim is to bring you closer to the heart and soul of
            different cultures through the art of perfumery.
          </p>
        </div>
      </div>

      {/* Photo band */}
      <img
        src="/perfume-shelf.jpg"
        alt="Perfume bottles on wooden shelves"
        className="block h-[240px] w-full object-cover md:h-[360px] lg:h-[430px]"
      />

      {/* What Makes Us Unique */}
      <div className="bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] px-6 pb-14 pt-10">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="font-heading text-center text-2xl font-normal text-[#c4623a] md:text-[26px]">
            What Makes Us Unique
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {features.map((f) => (
              <div key={f.title}>
                <h3 className="font-body text-[13px] font-semibold text-white">
                  {f.title}
                </h3>
                <p className="font-body mt-0.5 text-[13px] font-light leading-[1.45] text-white/90">
                  {f.text}
                </p>
              </div>
            ))}
          </div>

          <div className="font-body mt-14 space-y-4 text-[13px] font-light leading-[1.5] text-white/90">
            <p>
              Join us on this olfactory adventure as we celebrate the diverse
              tapestry of scents from around the world. Discover the captivating
              aromas that embrace the essence of local cultures and connect with
              the beauty of our shared humanity.
            </p>
            <p>Thank you for being a part of our journey.</p>
            <p>
              With love and gratitude,
              <br />
              The Local Face Perfumes Team
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
