// Fon rasmi: public/about-bg.jpg fayliga o'zingizning rasmni qo'ysangiz, u ishlatiladi.
// Agar u bo'lmasa, public/about-fallback.svg (arkalar) ko'rinadi.
const BG = "url('/about-bg.jpg'), url('/about-fallback.svg')"

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative flex min-h-[543px] w-full items-center justify-center overflow-hidden bg-[#0b0908] bg-cover bg-center bg-no-repeat px-6 py-20"
      style={{ backgroundImage: BG }}
    >
      {/* Qorong'i qoplama */}
      <div className="pointer-events-none absolute inset-0 bg-black/80" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-[700px] flex-col items-center text-center">
        <h2 className="font-heading text-4xl font-normal tracking-normal text-white md:text-5xl">
          About Us
        </h2>

        <p className="font-body mt-12 text-base font-light leading-[1.5] text-white/90 md:mt-14 md:text-[17px] md:leading-[24.5px]">
          At Local Face, we believe that perfumes are more than just scents;
          they are expressions of one&apos;s individuality and style. Our
          passion for exquisite fragrances led us to curate a collection that
          captures the essence of diverse personalities, bringing you an
          unparalleled olfactory experience.
        </p>
      </div>
    </section>
  )
}
