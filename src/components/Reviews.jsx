import {useTranslation} from "../i18n";
import React, { useState } from "react";
function load(id) {
  try {
    return JSON.parse(localStorage.getItem("lf-reviews-" + id)) || [];
  } catch {
    return [];
  }
}
export default function Reviews({ id, user, open }) {
 const {t}=useTranslation();
  const [list, setList] = useState(() => load(id)),
    [writing, setWriting] = useState(false),
    [limit, setLimit] = useState(3),
    [error, setError] = useState("");
  const avg = list.length
    ? list.reduce((s, r) => s + r.stars, 0) / list.length
    : 0;
  function save(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget),
      body = data.get("body").trim();
    if (!body) {
      setError("Write a few words about the fragrance.");
      return;
    }
    const next = [
      {
        stars: Number(data.get("stars")),
        body,
        date: new Date().toISOString(),
      },
      ...list,
    ];
    try {
      localStorage.setItem("lf-reviews-" + id, JSON.stringify(next));
      setList(next);
      setWriting(false);
      setError("");
    } catch {
      setError("Your browser could not save this review.");
    }
  }
  return (
    <section className="reviews" id="reviews">
      <h2>{t("Reviews")}</h2>
      <div className="review-summary">
        <div>
          {[5, 4, 3, 2, 1].map((stars) => (
            <div className="meter" key={stars}>
              <span>{stars} {t("stars")}</span>
              <progress
                max={list.length || 1}
                value={list.filter((r) => r.stars === stars).length}
              />
            </div>
          ))}
        </div>
        <div>
          <h3>
            {list.length ? avg.toFixed(1) + " "+t("out of 5") : t("No ratings yet")}
          </h3>
          <p>{list.length} {t("reviews in this browser")}</p>
          <button
            className="outline"
            onClick={() => (user ? setWriting(!writing) : open("account"))}
          >
            {t(writing ? "Cancel" : "Add a Review")}
          </button>
        </div>
      </div>
      {writing && user && (
        <form onSubmit={save}>
          <label>
            {t("Rating")}{" "}
            <select name="stars">
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} / 5
                </option>
              ))}
            </select>
          </label>
          <label> {t("Your review")} <textarea name="body" required maxLength={1200} />
          </label>
          <button className="primary">{t("Save review on this device")}</button>
          <p role="status">{t(error)}</p>
        </form>
      )}
      {list.slice(0, limit).map((r, i) => (
        <div className="review-row" key={i}>
          <span aria-label={r.stars + " stars"}>{"★".repeat(r.stars)}</span>
          <p>{r.body}</p>
          <small>{new Date(r.date).toLocaleDateString()}</small>
        </div>
      ))}
      {list.length > limit && ( <button className="outline" onClick={() => setLimit(limit + 3)}> {t("Load More")} </button>
      )}
    </section>
  );
}
