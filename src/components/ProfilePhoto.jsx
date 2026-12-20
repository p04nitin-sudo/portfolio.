import { useState } from "react";
import { profile } from "../data.js";

// Shows the photo from public/. If the file is missing or fails to load,
// the whole figure is hidden so the page never shows a broken-image icon.
export default function ProfilePhoto({ className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!profile.photo || failed) return null;

  return (
    <figure className={`relative ${className}`}>
      {/* solid offset block behind the photo, uses the palette's yellow */}
      <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-sun" />
      <img
        src={profile.photo}
        alt={profile.photoAlt}
        width="800"
        height="1000"
        decoding="async"
        onError={() => setFailed(true)}
        className="relative aspect-[4/5] w-full rounded-3xl border border-ink/15 bg-raised object-cover"
      />
    </figure>
  );
}