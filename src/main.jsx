import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Panels from "./components/Panels";
import Home from "./pages/Home";
import { products } from "./catalog";
import Product from "./pages/Product";
import { slug, variantKey } from "./productDetails";
import { session } from "./services/auth";
import "./style.css";
import "./cinema.css";
import "./local-features.css";
import {LanguageProvider,useTranslation} from "./i18n";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("lf-bag"));
    return Object.fromEntries(
      products
        .flatMap((p) => [100, 150].map((size) => variantKey(p.id, size)))
        .filter((key) => Number.isInteger(saved?.[key]) && saved[key] > 0)
        .map((key) => [key, Math.min(99, saved[key])]),
    );
  } catch {
    return {};
  }
}
function Storefront() {
  const {t}=useTranslation();
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme || "dark",
  );
  const [path, setPath] = useState(location.pathname);
  const productPath = path.replace(/\/$/, "");
  const current = products.find((p) => productPath === "/products/" + slug(p));
  useEffect(() => {
    const sync = () => {
      setPath(location.pathname);
      setPanel(null);
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    let alive = true;
    session()
      .then((account) => {
        if (alive && account) setUser(account);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries)
        target.classList.toggle("in-frame", isIntersecting);
    });
    document
      .querySelectorAll(
        ".product,.mosaic button,article,.values,.gallery,.notes figure,.hero,.sale,.welcome",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  const [cart, setCart] = useState(readCart);
  const [panel, setPanel] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("lf-theme", theme);
    } catch {
      /* Storage may be disabled. */
    }
  }, [theme]);
  useEffect(() => {
    try {
      localStorage.setItem("lf-bag", JSON.stringify(cart));
    } catch {
      /* Keep the bag available in memory. */
    }
  }, [cart]);
  function change(id, delta) {
    setCart((previous) => ({
      ...previous,
      [id]: Math.min(99, Math.max(0, (previous[id] || 0) + delta)),
    }));
  }
  function open(kind, item) {
    if (kind === "product") {
      const url = "/products/" + slug(item);
      if (location.pathname !== url) history.pushState({}, "", url);
      setPath(url);
      setPanel(null);
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    setPanel({ kind, item });
  }
  function toggleFavorite(id) {
    setFavorites((saved) =>
      saved.includes(id) ? saved.filter((n) => n !== id) : [...saved, id],
    );
  }
  return (
    <div id="top">
      <a className="skip" href="#main">
        {t("Skip to content")}
      </a>
      <Header
        open={open}
        theme={theme}
        toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        count={Object.values(cart).reduce((n, v) => n + v, 0)}
        user={user}
      />
      {current ? (
        <Product
          key={current.id}
          p={current}
          {...{ open, cart, change, favorites, toggleFavorite, user }}
        />
      ) : (
        <Home open={open} />
      )}
      <Footer />
      {panel && (
        <Panels
          {...{
            panel,
            open,
            cart,
            change,
            user,
            setUser,
            favorites,
            toggleFavorite,
          }}
          close={() => setPanel(null)}
        />
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<LanguageProvider><Storefront /></LanguageProvider>);
