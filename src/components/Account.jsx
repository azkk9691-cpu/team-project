import {useTranslation} from "../i18n";
import React, { useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import * as auth from "../services/auth";
import AccountAvatar from "./AccountAvatar";
import { art } from "../catalog";
import "../account.css";

function moveLight(event) {
  if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const scene = event.currentTarget;
  const bounds = scene.getBoundingClientRect();
  scene.style.setProperty("--pan-x", ((event.clientX - bounds.left) / bounds.width - 0.5) * 22 + "px");
  scene.style.setProperty("--pan-y", ((event.clientY - bounds.top) / bounds.height - 0.5) * 14 + "px");
}

export default function Account({ user, setUser }) {
 const {t}=useTranslation();
  const [mode, setMode] = useState("Register");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [draftName, setDraftName] = useState("");
  function switchTo(next) {
    setMode(next);
    setMessage("");
    setVisible(false);
  }
  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setMessage("");
    try {
      if (mode === "Reset password") {
        setUser(await auth.reset(fields.username, fields.code, fields.password));
        switchTo("Sign in");
        setMessage("Password updated. Save your new recovery code.");
      } else {
        const account = await (
          mode === "Register" ? auth.register : auth.login
        )(fields.username, fields.password);
        setUser(account);
        setMessage(mode === "Register" ? "Account created." : "Signed in.");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="account-layout" onPointerMove={moveLight} onPointerLeave={event => {
      event.currentTarget.style.removeProperty("--pan-x");
      event.currentTarget.style.removeProperty("--pan-y");
    }}>
      <div className="account-scene" aria-hidden="true">
        <div className="account-aura" />
        <div className="account-orbit" />
        <div className="account-flacon"><img src={art("hero")} alt="" /></div>
        <img className="account-wordmark" src={art("logo")} alt="" />
      </div>
      <div className="account-body">
      <AccountAvatar name={user?.username || draftName} />
      {user ? (
        <>
          <h3>{user.username}</h3>
          {user.recovery && (
            <p className="account-recovery">
              {t("Keep this one-time recovery code somewhere private.")}{" "}
              <strong>{user.recovery}</strong>
            </p>
          )}
          <button
            className="primary"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await auth.logout();
              } catch (error) {
                setMessage(error.message);
                return;
              } finally {
                setBusy(false);
              }
              setUser(null);
              setDraftName("");
              switchTo("Sign in");
              setMessage("Signed out.");
            }}
          > {t("Sign out")} </button>
        </>
      ) : (
        <form onSubmit={submit}>
          <h3>{t(mode)}</h3>
          <label>
            {t("Name")}
            <input
              type="text"
              name="username"
              onChange={event => setDraftName(event.target.value)}
              autoCapitalize="words"
              spellCheck={false}
              autoComplete="username"
              maxLength={254}
              required
            />
          </label>
          {mode === "Reset password" && (
            <label> {t("Recovery code")} <input name="code" required />
            </label>
          )}
          <label>
            {t(mode === "Reset password" ? "New password" : "Password")}
            <span className="password" key={mode === "Reset password" ? "reset" : "account"}>
              <input
                type={visible ? "text" : "password"}
                name="password"
                autoComplete={
                  mode === "Sign in" ? "current-password" : "new-password"
                }
                required
                maxLength={128}
              />
              <button
                type="button"
                aria-label={t(visible ? "Hide password" : "Show password")}
                onClick={() => setVisible(!visible)}
              >
                {visible ? <EyeOff /> : <Eye />}
              </button>
            </span>
          </label>
          <button className="primary" disabled={busy}>
            {t(busy ? "Please wait…" : mode)} <ArrowRight size={18} aria-hidden="true" />
          </button>
          <div className="form-links">
            {(mode === "Register" ? ["Sign in"] : ["Sign in", "Register", "Reset password"])
              .filter((item) => item !== mode)
              .map((item) => (
                <button
                  disabled={busy}
                  type="button"
                  key={item}
                  onClick={() => switchTo(item)}
                >
                  {t(item === "Reset password" ? "Forgot password?" : item)}
                </button>
              ))}
          </div>
        </form>
      )}
      <p role="status">{t(message)}</p>
      </div>
    </div>
  );
}
