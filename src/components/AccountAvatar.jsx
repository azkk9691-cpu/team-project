import React from "react";
import { UserRound } from "lucide-react";

const letters = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
  : null;

export default function AccountAvatar({ name = "" }) {
  const text = name.trimStart();
  const initial = text.match(/^[og][‘’ʻʼ']/iu)?.[0]
    ?? letters?.segment(text).containing(0)?.segment
    ?? Array.from(text)[0];
  return (
    <span className="account-avatar" aria-hidden="true">
      {initial ? initial.toUpperCase() : <UserRound />}
    </span>
  );
}
