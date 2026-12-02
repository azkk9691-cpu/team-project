import React from "react";
import ScentAir from "./ScentAir";

const services = [
  {
    number: "01.",
    title: "Personal Fragrance Consultations",
    text: "Choosing the right fragrance can be a deeply personal experience. Our team of knowledgeable fragrance experts is here to guide you through the selection process, whether you’re searching for a signature scent, a gift for a loved one, or need assistance in exploring new olfactory territories. We take the time to understand your preferences and suggest the perfect matches.",
    image: "/art/collection-4.webp",
    alt: "A delicate perfume bottle resting among fresh daisies",
  },
  {
    number: "02.",
    title: "Custom Fragrance Creation",
    text: "Experience the art of bespoke perfumery with our custom fragrance creation service. Work closely with our skilled perfumers to craft a scent that is uniquely yours. From selecting individual notes to fine-tuning the final blend, our experts will guide you every step of the way. Whether it’s a special occasion, a gift for someone dear, or a personal signature, create a fragrance that is an unforgettable experience.",
    image: "/art/values.webp",
    alt: "A citrus perfume framed by leaves and blossoms",
  },
  {
    number: "03.",
    title: "Scented Gift Selection",
    text: "Looking for a meaningful gift that leaves a lasting impression? Our scented gift selection service is designed to help you find the perfect fragrance gift for any occasion. Whether it’s a birthday, anniversary, or a gesture of appreciation, our experts will assist you in choosing a fragrance that perfectly conveys your sentiments and makes the recipient feel cherished.",
    image: "/art/collection-2.webp",
    alt: "Three amber perfume bottles presented in a gift box with ribbon",
  },
  {
    number: "04.",
    title: "Fragrance Events and Workshops",
    text: "Join us for fragrance-centric events and workshops that celebrate the art of perfumery. Immerse yourself in the captivating world of scents, learn from experts, and discover the nuances of different fragrance families. These events are perfect for fragrance enthusiasts and novices alike, providing a unique opportunity to expand your olfactory knowledge.",
    image: "/art/collection-5.webp",
    alt: "Ornate black and gold perfume flacons on a wooden table",
  },
  {
    number: "05.",
    title: "Eco-friendly Initiatives",
    text: "At Local Face, we are committed to sustainability and eco-conscious practices. As part of our services, we offer guidance on selecting environmentally friendly and cruelty-free fragrances. We partner with brands that share our values and are dedicated to making a positive impact on the planet.",
    image: "/art/article-1.webp",
    alt: "A perfume bottle in a sunlit lavender field",
  },
  {
    number: "06.",
    title: "Online Shopping Convenience",
    text: "Explore our carefully curated collection of perfumes from the comfort of your home. Our user-friendly website offers a seamless online shopping experience, complete with detailed product descriptions and customer reviews. You can also reach out to our customer support team for any assistance during your shopping journey.",
    image: "/art/collection-6.webp",
    alt: "A gem-cut perfume bottle glowing against a deep blue background",
  },
];

const styles = `
.services-page{background:var(--bg);color:var(--ink);padding-bottom:clamp(3rem,6vw,5rem)}
.services-hero{position:relative;isolation:isolate;overflow:hidden;display:grid;place-items:center;text-align:center;min-height:clamp(300px,33vw,430px);padding:clamp(3rem,6vw,5rem) 6%;background:#0b0908 url("/art/texture-1.webp") center/cover;color:#f5f2ee}
.services-hero:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 30%,#00000055,transparent 65%),linear-gradient(#0a0807cc,#0a0807e6)}
.services-hero h1{font-size:clamp(2rem,3.2vw,2.9rem);font-weight:450;letter-spacing:-.035em}
.services-hero p{max-width:730px;margin:1.6rem auto 0;font-size:clamp(.95rem,1.2vw,1.06rem);line-height:1.75;color:#d9d4cf;font-weight:350}
.services-list{display:grid;gap:clamp(3.5rem,8vw,8rem);padding-block:clamp(3.5rem,7vw,7rem)}
.service{display:grid;grid-template-columns:1fr 1fr;gap:clamp(2rem,6vw,6rem);align-items:center}
.service-copy{max-width:560px}
.service.flip .service-copy{order:2;justify-self:end}
.service-number{display:block;color:var(--accent);font-size:clamp(1.8rem,2.6vw,2.4rem);font-weight:400;letter-spacing:-.04em;margin-bottom:clamp(1.2rem,2.6vw,2.2rem)}
.service h2{color:var(--ink);font-size:clamp(1.3rem,2vw,1.75rem);font-weight:600;margin-bottom:clamp(1.2rem,2.4vw,2rem)}
.service p{color:var(--muted);font-size:clamp(.92rem,1.12vw,1.02rem);line-height:1.72}
.service img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px}
.services-closing{max-width:780px;margin-inline:auto}
.services-closing p{color:var(--muted);font-size:clamp(.92rem,1.1vw,1rem);line-height:1.72;margin-bottom:1.4rem}
.services-signature{color:var(--ink)}
@media(max-width:820px){
.service{grid-template-columns:1fr;gap:1.8rem}
.service.flip .service-copy{order:0;justify-self:start}
.service-copy{max-width:none}
.service-number{margin-bottom:1rem}
}
`;

export default function OurServices() {
  return (
    <main id="main" className="services-page">
      <style>{styles}</style>

      <section className="services-hero">
        <ScentAir />
        <div className="wrap">
          <h1>Our Services</h1>
          <p>
            At Local Face, we are dedicated to providing you with a delightful
            and immersive perfume shopping experience. Our knowledgeable team is
            here to assist you in finding the perfect scent that complements
            your unique personality and style. We take pride in offering a range
            of services that go beyond just selling perfumes, aiming to make
            your journey with us truly special.
          </p>
        </div>
      </section>

      <div className="wrap services-list">
        {services.map((service, index) => (
          <article
            className={"service" + (index % 2 ? " flip" : "")}
            key={service.number}
          >
            <div className="service-copy">
              <span className="service-number">{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.text}</p>
            </div>
            <img src={service.image} alt={service.alt} loading="lazy" />
          </article>
        ))}
      </div>

      <section className="wrap services-closing">
        <p>
          At Local Face, our passion for perfumery drives us to go above and
          beyond to serve you better. We invite you to experience our exceptional
          services and indulge in the world of luxurious scents. Let us be your
          trusted fragrance destination, where your olfactory dreams come to
          life.
        </p>
        <p>
          If you have any questions or need assistance, please do not hesitate
          to reach out to our friendly team. We’re here to make your fragrance
          exploration a truly memorable one.
        </p>
        <p className="services-signature">Your Local Face Team</p>
      </section>
    </main>
  );
}
