import ScentAir from "../components/ScentAir";
import {useTranslation} from "../i18n";
import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { art, products, money, collections, articles } from "../catalog";

function Hero({ open }) {
 const {t}=useTranslation();
  const hero = useRef(null);
  useEffect(() => {
    const el = hero.current;
    const allowed = matchMedia(
      "(min-width: 800px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame;
    function scroll() {
      if (!allowed.matches || frame) return;
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--depth", Math.min(scrollY, 800) * 0.1 + "px");
        frame = 0;
      });
    }
    function light(e) {
      if (allowed.matches)
        el.style.setProperty(
          "--spot",
          (e.clientX / window.innerWidth) * 100 + "%",
        );
    }
    window.addEventListener("scroll", scroll, { passive: true });
    el.addEventListener("pointermove", light);
    return () => {
      window.removeEventListener("scroll", scroll);
      el.removeEventListener("pointermove", light);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section className="hero" ref={hero}><ScentAir/>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1> {t("Elevate Your Spirit with")} <br className="desktop-break" /> {t("Victory Scented Fragrances!")} </h1>
          <p> {t("Shop now and embrace the sweet smell of victory")} <br className="desktop-break" /> {t("with Local Face.")} </p>
          <button className="primary" onClick={()=>open("benefits")}> {t("Shop Now")} </button>
        </div>
        <button
          className="bottle"
          aria-label={t("Explore the Victory Scented flacon")}
          onClick={() => open("artwork", "hero")}
        >
          <img
            src={art("hero")}
            alt={t("Golden perfume flacon surrounded by a splash of amber")}
            fetchPriority="high"
          />
        </button>
        <div className="dust" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 97) + "%",
                top: ((i * 19) % 91) + "%",
                animationDelay: -i + "s",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
function Welcome() {
 const {t}=useTranslation();
  return (
    <section className="welcome"><ScentAir/>
      <div>
        <h2>{t("Welcome to Local Face")}</h2>
        <p> {t("Welcome to Local Face Perfumes, where the spirit of victory and triumph come alive through scents that empower and inspire. Our curated collection, aptly named \"Victory Scented,\" is a celebration of success and elegance, designed to unleash your victorious essence. Indulge in the sweet taste of triumph with captivating fragrances that tell the tale of your achievements. At Local Face, we believe that every victory deserves a signature scent, and we are dedicated to providing unforgettable fragrances that elevate your spirit and empower your journey.")} </p>
      </div>
    </section>
  );
}
function Values({ open }) {
 const {t}=useTranslation();
  return (
    <section className="values reveal"><ScentAir/>
      <button
        className="values-photo"
        aria-label={t("Explore the citrus still life")}
        onClick={() => open("artwork", "values")}
      >
        <img
          loading="lazy"
          src={art("values")}
          alt={t("A citrus perfume framed by leaves and blossoms")}
        />
      </button>
      <div>
        <h2>{t("Our Values")}</h2>
        <p> {t("At Local Face, our perfume retail store is built on a foundation of passion and authenticity. We believe in celebrating the individuality of every customer, providing a diverse collection of scents that resonate with their unique personality and style. Our dedicated team of fragrance enthusiasts is committed to creating a welcoming and inclusive environment, where connections are forged, and inspiration thrives.")} </p>
        <p> {t("Embracing sustainability and continuous learning, Local Face strives to be more than just a shopping destination; we are a community that inspires and empowers individuals on their fragrance journey.")} </p>
      </div>
    </section>
  );
}
function Carousel({ title, id, items, render, kind }) {
 const {t}=useTranslation();
  const [offset, setOffset] = useState(0);
  const track = useRef(null);
  function cycle(step) {
    setOffset((n) => (n + step + items.length) % items.length);
    track.current.scrollLeft = 0;
  }
  return (
    <section className={"wrap section reveal " + kind} id={id}><ScentAir/>
      <h2>{t(title)}</h2>
      <div className="carousel">
        <button
          className="prev icon"
          aria-label={t("Previous " + kind)}
          onClick={() => cycle(-1)}
        >
          <ChevronLeft />
        </button>
        <div ref={track} className="track">
          {items.map((_, i) =>
            render(
              items[(offset + i) % items.length],
              (offset + i) % items.length,
            ),
          )}
        </div>
        <button
          className="next icon"
          aria-label={t("Next " + kind)}
          onClick={() => cycle(1)}
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
export function BestSelling({ open, title = "Best selling products" }) {
 const {t}=useTranslation();
  function tilt(e) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--tilt",
      ((e.clientX - box.left - box.width / 2) / box.width) * 6 + "deg",
    );
  }
  return (
    <Carousel
      title={title}
      id="products"
      kind="products"
      items={products}
      render={(p) => (
        <button
          className="product"
          key={p.id}
          onPointerMove={tilt}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
          onClick={() => open("product", p)}
        >
          <img src={p.image} loading="lazy" alt="" />
          <h3>{p.name}</h3>
          <span>
            <b>{money(p.price)}</b> {t("100ml")} </span>
        </button>
      )}
    />
  );
}
function Collections({ open }) {
 const {t}=useTranslation();
  return (
    <section className="wrap section collections reveal"><ScentAir/>
      <h2>{t("Our Collections")}</h2>
      <div className="mosaic">
        {collections.map(([name], i) => (
          <button key={name} onClick={() => open("collection", i)}>
            <img src={art("collection-" + (i + 1))} alt="" loading="lazy" />
            <span>{t(name)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
function Sale({ open }) {
 const {t}=useTranslation();
  return (
    <section className="wrap sale reveal"><ScentAir/>
      <div>
        <h2> {t("Perfume Year-End Sale!")} <br /> {t("Up to 50% OFF")} </h2>
        <p> {t("Discover an exquisite collection of premium perfumes at unbelievable prices during our exclusive Perfume Sale!")} </p>
        <button className="primary" onClick={() => open("sale")}> {t("Know More")} </button>
      </div>
    </section>
  );
}
function Articles({ open }) {
 const {t}=useTranslation();
  return (
    <Carousel
      title="Latest Articles"
      kind="articles"
      items={articles}
      render={([title, excerpt], i) => (
        <article key={title}>
          <button
            className="story-image"
            aria-label={t(title)}
            onClick={() => open("article", i)}
          >
            <img src={art("article-" + (i + 1))} alt="" loading="lazy" />
          </button>
          <h3>{t(title)}</h3>
          <p>{t(excerpt)}</p>
          <button
            className="outline"
            aria-label={t("Read More")+" — "+t(title)}
            onClick={() => open("article", i)}
          > {t("Read More")} </button>
        </article>
      )}
    />
  );
}
export default function Home({ open }) {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("appeared");
          observer.unobserve(entry.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <main id="main">
      <Hero open={open} />
      <Welcome />
      <Values open={open} />
      <BestSelling open={open} />
      <Collections open={open} />
      <Sale open={open} />
      <Articles open={open} />
    </main>
  );
}
