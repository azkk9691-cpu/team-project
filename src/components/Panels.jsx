import {useTranslation} from "../i18n";
import { variantKey, priceFor } from "../productDetails";
import React, { useState, useEffect, useRef } from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import CollectionGallery from "./CollectionGallery";
import Account from "./Account";
import { Navigation } from "./Header";
import { products, articles, art, money } from "../catalog";

function Search({ show }) {
 const {t}=useTranslation();
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = products.filter((p) =>
    (p.name + " " + p.notes).toLowerCase().includes(term),
  );
  return (
    <>
      <label> {t("Find a fragrance")} <input
          type="search"
          value={query}
          placeholder={t("Name or scent note")}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <ProductList items={results} show={show} empty="No matching perfumes." />
    </>
  );
}
function ProductList({ items, show, empty }) {
 const {t}=useTranslation();
  return items.length ? (
    items.map((p) => (
      <button key={p.id} className="result" onClick={() => show("product", p)}>
        <img src={p.image} alt="" />
        <span>
          {p.name}
          <small>{money(p.price)} · 100ml</small>
        </span>
      </button>
    ))
  ) : (
    <p>{t(empty)}</p>
  );
}
function Cart({ cart, change }) {
 const {t}=useTranslation();
  const lines = products
    .flatMap((p) =>
      [100, 150].map((size) => ({
        ...p,
        size,
        id: variantKey(p.id, size),
        price: priceFor(p, size),
      })),
    )
    .filter((p) => cart[p.id] > 0);
  if (!lines.length) return <p>{t("Your shopping bag is empty.")}</p>;
  return (
    <>
      {lines.map((p) => (
        <div key={p.id} className="cart-line">
          <img src={p.image} alt="" />
          <div>
            <h3>{p.name}</h3>
            <small>
              {p.size}ml · {money(p.price)}
            </small>
            <div className="qty">
              <button
                aria-label={"Decrease " + p.name}
                onClick={() => change(p.id, -1)}
              >
                <Minus size={16} />
              </button>
              <output>{cart[p.id]}</output>
              <button
                aria-label={"Increase " + p.name}
                disabled={cart[p.id] >= 99}
                onClick={() => change(p.id, 1)}
              >
                <Plus size={16} />
              </button>
              <button
                aria-label={"Remove " + p.name}
                onClick={() => change(p.id, -cart[p.id])}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
      <div className="total">
        {t("Total")}{" "}
        <strong>
          {money(lines.reduce((n, p) => n + p.price * cart[p.id], 0))}
        </strong>
      </div>
    </>
  );
}
export default function Panels({
  panel,
  open,
  close,
  cart,
  change,
  favorites,
  user,
  setUser,
}) {
 const {t}=useTranslation();
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current,
      prior = document.activeElement;
    el.showModal();
    document.body.classList.add("locked");
    return () => {
      el.close();
      document.body.classList.remove("locked");
      prior?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    dialog.current.scrollTop = 0;
    (
      dialog.current.querySelector("input") ||
      dialog.current.querySelector(".dismiss")
    ).focus({ preventScroll: true });
  }, [panel.kind]);
  const { kind, item } = panel;
  let title, content;
  switch (kind) {
    case "benefits":
      title="Why shop with Local Face?";
      content=<div className="benefits">{[
        ["Explore the notes","See how each fragrance unfolds, from the first citrus notes to the warm base."],
        ["Compare bottle sizes","Choose between 100 ml and 150 ml and see the price before adding to your bag."],
        ["Find your favourites","Search by name or scent and keep your favourite bottles together while you browse."]
    ].map(([heading,copy])=><section key={heading}><h3>{t(heading)}</h3><p>{t(copy)}</p></section>)}</div>;
      break;
    case "collection":
      title = "Our Collections";
      content = <CollectionGallery initial={item} />;
      break;
    case "article": {
      const [name, desc, extra] = (
        articles
      )[item];
      title = name;
      content = (
        <>
          <img
            className="preview-img"
            src={art(kind + "-" + (item + 1))}
            alt=""
          />
          <p>{t(desc)}</p>
          {extra && <p>{t(extra)}</p>}
        </>
      );
      break;
    }
    case "artwork":
      title = item === "hero" ? "Victory Scented" : "Citrus and blossoms";
      content = (
        <>
          <img className="artwork-view" src={art(item)} alt={title} />
          <p>
            {t(item === "hero"
              ? "Golden glass, curling amber and a crown-shaped stopper introduce the Victory Scented collection."
              : "A citrus slice, pale blossoms and fresh leaves frame the bottle in our botanical still life.")}
          </p>
        </> ); break; case "sale": title = "Perfume Year-End Sale"; content = ( <>
          <img
            className="preview-img"
            src={art("sale")}
            alt={t("Black perfume bottle")}
          />
          <h3>{t("Up to 50% OFF")}</h3>
          <p> {t("Promotion preview for selected fragrances. The demo bag shows catalogue prices.")} </p>
          <button className="primary" onClick={()=>open("search")}> {t("Explore perfumes")} </button>
        </> ); break; case "search": title = "Search perfumes"; content = <Search show={open} />; break; case "menu": title = "Menu"; content = ( <div
          onClick={(e) => {
            if (e.target.closest("a")) close();
          }}
        >
          <Navigation />
        </div> ); break; case "account": title = "Your account"; content = <Account user={user} setUser={setUser} />; break; case "wishlist": title = "Your wishlist"; content = ( <ProductList
          items={products.filter((p) => favorites.includes(p.id))}
          show={open}
          empty="Save a perfume from its detail page."
        /> ); break; default: title = "Shopping bag"; content = <Cart cart={cart} change={change} />;
  }
  return (
    <dialog
      ref={dialog}
      className={kind === "account" ? "account-dialog" : kind === "cart" ? "drawer" : ""}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) {
          const r = e.target.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right || e.clientY < r.top ||
            e.clientY > r.bottom
          )
            close();
        }
      }}
    >
      <div className="panel-head">
        <h2 id="dialog-title" className={kind === "account" ? "sr" : undefined}>{t(title)}</h2>
        <button className="icon dismiss" aria-label={t("Close")} onClick={close}>
          <X />
        </button>
      </div>
      {content}
    </dialog>
  );
}
