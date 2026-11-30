import ScentAir from "../components/ScentAir";
import {useTranslation} from "../i18n";
import React, { useState } from "react";

import { art } from "../catalog";
const columns = {
  Categories: ["Fashion", "Jewelry", "Sports", "Electronics", "Indoor"],
  Shopping: ["Payments", "Delivery options", "Buyer protection"],
  "Customer care": [
    "Help center",
    "Terms & Conditions",
    "Privacy policy",
    "Returns & refund",
    "Survey & feedback",
  ],
  Pages: ["About Us", "Shop", "Contact Us", "Services", "Blog"],
};
export default function Footer() {
 const {t}=useTranslation();
  const [message, setMessage] = useState("");
  function subscribe(e) {
    e.preventDefault();
    const email = e.currentTarget.elements.email.value.trim().toLowerCase();
    try {
      const saved = JSON.parse(localStorage.getItem("lf-newsletter") || "[]");
      if (saved.includes(email)) {
        setMessage("Already saved in this browser.");
        return;
      }
      localStorage.setItem("lf-newsletter", JSON.stringify([...saved, email]));
      setMessage("Demo subscription saved in this browser.");
      e.currentTarget.reset();
    } catch {
      setMessage("Unable to save this demo subscription.");
    }
  }
  return (
    <footer><ScentAir/>
      <div className="wrap">
        <img className="logo" src={art("logo")} alt={t("Local Face")} />
        <div className="footer-grid">
          <section>
            <h3>{t("Subscribe to Our Newsletter:")}</h3>
            <p> {t("Receive Updates on New Arrivals and")} <br /> {t("Special Promotions!")} </p>
            <form onSubmit={subscribe}>
              <label className="sr" htmlFor="newsletter"> {t("Your email")} </label>
              <input
                type="email"
                id="newsletter"
                name="email"
                placeholder={t("Your email here")}
                required
              />
              <button className="primary">{t("Submit")}</button>
            </form>
            <small>{t("Local demo · No emails are sent.")}</small>
            <p role="status">{t(message)}</p>
          </section>
          {Object.entries(columns).map(([title, items]) => (
            <div key={title}>
              <strong>{t(title)}</strong>
              {items.map((item) => (
                <span key={item}>{t(item)}</span>
              ))}
            </div>
          ))}
        </div>

      </div>
    </footer>
  );
}
