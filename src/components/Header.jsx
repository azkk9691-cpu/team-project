import {useTranslation} from "../i18n";
import React from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Sun,
  Moon,
  Menu,
} from "lucide-react";
import { art } from "../catalog";
import AccountAvatar from "./AccountAvatar";

export function Navigation() {
 const {t}=useTranslation();
  return (
    <nav aria-label={t("Main navigation")}>
      <a
        href="/#top"
        aria-current={location.pathname === "/" ? "page" : undefined}
      > {t("Home")} </a>
      {["Shop", "About us", "Services", "Blog"].map((name) => (
        <span key={name} aria-disabled="true">
          {t(name)}
        </span>
      ))}
    </nav>
  );
}
export default function Header({ open, theme, toggleTheme, count, user }) {
 const {t,language,setLanguage}=useTranslation();
  function action(name, Icon, kind) {
    return (
      <button
        className={"icon " + kind}
        aria-label={t(name)}
        onClick={() => open(kind)}
      >
        <Icon />
        {kind === "cart" && <small>{count}</small>}
      </button>
    );
  }
  return (
    <header>
      <div className="wrap bar">
        <a href="/#top" aria-label={t("Local Face home")}>
          <img className="logo" src={art("logo")} alt={t("Local Face")} />
        </a>
        <Navigation />
        <div className="tools"><select className="locale-select" aria-label={t("Language")} value={language} onChange={e=>setLanguage(e.target.value)}><option value="en">{t("EN")}</option><option value="uz">{t("UZ")}</option><option value="ru">{t("RU")}</option></select>
          {action("Search perfumes", Search, "search")}
          <button
            className="icon account"
            aria-label={t(user ? "My account" : "Account")}
            title={user?.username || t("Account")}
            onClick={() => open("account")}
          >
            {user ? <AccountAvatar name={user.username} /> : <UserRound />}
          </button>
          {action("Wishlist", Heart, "wishlist")}
          {action("Shopping bag", ShoppingBag, "cart")}
          <button
            className="icon"
            aria-label={
              "Switch to " + (theme === "dark" ? "light" : "dark") + " mode"
            }
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          {action("Open menu", Menu, "menu")}
        </div>
      </div>
    </header>
  );
}
