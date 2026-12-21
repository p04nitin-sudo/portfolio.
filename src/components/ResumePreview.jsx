
import { useEffect } from "react";
import { profile } from "../data.js";
import { Icon } from "./Icons.jsx";

export default function ResumePreview({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-paper shadow-2xl"
      >
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h2
              id="resume-title"
              className="font-display text-lg font-semibold"
            >
              My Resume
            </h2>
            <p className="text-xs text-ink/60">
              {profile.name} · PDF Document
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              aria-label="Open resume in new tab"
              className="hidden items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm transition hover:bg-ink hover:text-paper sm:inline-flex"
            >
              <Icon.ArrowUpRight className="h-4 w-4" />
              Open
            </a>

            <a
              href={profile.resume}
              download
              aria-label="Download resume"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-onaccent transition hover:opacity-85"
            >
              <Icon.Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-paper"
            >
              <Icon.Close className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="min-h-0 flex-1 bg-neutral-200">
          <iframe
            src={profile.resume}
            title={`${profile.name} resume preview`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
