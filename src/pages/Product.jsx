import {useTranslation} from "../i18n";
import React, { useEffect, useState } from "react";
import { Heart, Plus, Minus } from "lucide-react";
import { art, money } from "../catalog";
import { details, variantKey, priceFor } from "../productDetails";
import { BestSelling } from "./Home";
import Reviews from "../components/Reviews";

export default function Product({
  p,
  open,
  cart,
  change,
  favorites,
  toggleFavorite,
  user,
}) {
 const {t}=useTranslation();
  const d = details[p.id];
  const [size, setSize] = useState(100),
    [quantity, setQuantity] = useState(1),
    [zoom, setZoom] = useState(false);
  const key = variantKey(p.id, size),
    remaining = 99 - (cart[key] || 0);
  useEffect(() => {
    document.title = p.name + " | Local Face";
    return () => {
      document.title = "Local Face | Perfumes";
    };
  }, [p]);
  return (
    <main id="main" className="detail-page">
      <div className="wrap">
        <div className="crumb">
          <a href="/#top">{t("Home")}</a> / <a href="/#products">{t("Products")}</a> /{" "}
          <span>{p.name}</span>
        </div>
        <section className="fragrance">
          <div className="gallery">
            <button
              className={"showpiece " + (zoom ? "zoom" : "")}
              aria-label={t(zoom ? "Show full bottle" : "Inspect bottle detail")}
              onClick={() => setZoom(!zoom)}
            >
              <img src={p.image} alt={p.name + " perfume bottle"} />
            </button>
            <div className="dots">
              {[false, true].map((v) => (
                <button
                  key={String(v)}
                  aria-label={t(v ? "Close-up view" : "Full bottle view")}
                  aria-pressed={zoom === v}
                  onClick={() => setZoom(v)}
                />
              ))}
            </div>
          </div>
          <div className="purchase">
            <h1>{p.name}</h1>
            <p>{t(d.intro)}</p>
            <a className="rating-link" href="#reviews">
              <span aria-hidden="true">☆ ☆ ☆ ☆ ☆</span> {t("Reviews and ratings")} </a>
            <div className="sizes" aria-label={t("Bottle size")}>
              {[100, 150].map((s) => (
                <button
                  key={s}
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s);
                    setQuantity(1);
                  }}
                >
                  <img src={p.image} alt="" />
                  <span>{s} ml</span>
                </button>
              ))}
            </div>
            <strong className="price">{money(priceFor(p, size))}</strong>
            <div className="buy-controls">
              <span>{t("Qty")}</span>
              <div className="stepper">
                <button
                  aria-label={t("Decrease quantity")}
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(quantity - 1)}
                >
                  <Minus />
                </button>
                <output>{quantity}</output>
                <button
                  aria-label={t("Increase quantity")}
                  disabled={quantity >= remaining}
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus />
                </button>
              </div>
              <button
                className="wish"
                aria-pressed={favorites.includes(p.id)}
                onClick={() => toggleFavorite(p.id)}
              >
                {t("Wish list")}{" "}
                <Heart
                  fill={favorites.includes(p.id) ? "currentColor" : "none"}
                />
              </button>
            </div>
            <button
              className="bag-button"
              disabled={remaining <= 0}
              onClick={() => {
                change(key, Math.min(quantity, remaining));
                setQuantity(1);
                open("cart");
              }}
            > {t("Add to Bag")} </button>
          </div>
        </section>
        <section className="essay">
          <h2>{t("Product Details")}</h2>
          <p>{t(d.intro)}</p>
          <h2>{t("The Golden Overture")}</h2>
          <p>{t(d.movement)}</p>
          <h2>{t("Key Notes")}</h2>
          <div className="notes">
            {d.notes.map((note, i) => (
              <figure key={note}>
                <figcaption>
                  <b>{t(["Top Note", "Heart Note", "Base Note"][i])}</b>
                  {t(note)}
                </figcaption>
                <img src={art(d.images[i])} loading="lazy" alt="" />
              </figure>
            ))}
          </div>
          <h2>{t("The Heart of Elegance")}</h2>
          <p>{t(d.heart)}</p>
          <h2>{t("The Ultimate Expression of Luxury")}</h2>
          <p>{t(d.gift)}</p>
        </section>
        <Reviews id={p.id} user={user} open={open} />
      </div>
      <BestSelling title="Discover More" open={open} />
    </main>
  );
}
