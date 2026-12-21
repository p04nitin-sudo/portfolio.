
import { useState } from "react";
import { profile } from "../data.js";
import { Icon } from "./Icons.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socialButton =
    "inline-flex items-center gap-2 rounded-full border border-accent/25 bg-raised px-5 py-3 font-medium text-ink transition-all hover:-translate-y-1 hover:bg-accent hover:text-onaccent";

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-paper px-6 py-24 text-ink transition-colors duration-300 md:py-32"
    >
      {/* Theme-based background glow */}
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-20 -z-10 h-96 w-96 rounded-full bg-sun/25 blur-3xl" />

      <div className="mx-auto grid max-w-[1200px] items-center gap-16 lg:grid-cols-2 lg:gap-20">

        {/* LEFT SIDE */}
        <div>
          <p className="mb-6 font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Get in touch
          </p>

          <h2 className="max-w-xl font-display text-5xl font-medium leading-tight tracking-tight md:text-7xl">
            Let's build something amazing together.
          </h2>

          <p className="mt-7 max-w-lg text-base leading-8 text-ink/65 md:text-lg">
            Have a project, internship or job opportunity in mind?
            I would love to hear from you. Let's connect and create
            something meaningful together.
          </p>

          <div className="mt-10">
            <p className="mb-3 text-sm font-medium text-ink/55">
              Email me at
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="break-all font-display text-xl font-semibold text-accent underline decoration-accent/30 underline-offset-8 transition hover:decoration-accent md:text-2xl"
            >
              {profile.email}
            </a>
          </div>

          {/* Social Buttons */}
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-display font-medium text-onaccent shadow-lg shadow-accent/15 transition-all hover:-translate-y-1 hover:brightness-90"
            >
              {copied ? (
                <Icon.Check className="h-5 w-5" />
              ) : (
                <Icon.Copy className="h-5 w-5" />
              )}
              {copied ? "Copied" : "Copy email"}
            </button>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={socialButton}
            >
              <Icon.Github className="h-5 w-5" />
              GitHub
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className={socialButton}
            >
              <Icon.Linkedin className="h-5 w-5" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* RIGHT SIDE PROFILE CARD */}
        <div className="relative mx-auto w-full max-w-md">

          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-accent/15 blur-2xl" />

          <div className="overflow-hidden rounded-[2rem] border border-accent/20 bg-raised p-7 shadow-2xl shadow-accent/10 transition-all duration-300 hover:-translate-y-1 md:p-9">

            {/* Card Header */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-ink/50">
                Developer Profile
              </span>

              <span className="flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Available
              </span>
            </div>

            {/* Profile Image */}
            <div className="mt-8 flex justify-center">
              <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-raised bg-accent/10 shadow-xl ring-4 ring-accent/15">
                <img
                  src={profile.photo}
                  alt={profile.photoAlt || profile.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Name and Role */}
            <div className="mt-6 text-center">
              <h3 className="font-display text-3xl font-semibold tracking-tight text-ink">
                {profile.name}
              </h3>

              <p className="mt-2 text-base font-medium text-accent">
                {profile.role}
              </p>

              <p className="mt-3 text-sm leading-6 text-ink/60">
                {profile.intro}
              </p>
            </div>

            {/* Profile Details */}
            <div className="mt-8 space-y-4 border-t border-accent/15 pt-6">

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon.MapPin className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs text-ink/50">Location</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon.BriefcaseBusiness className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs text-ink/50">Specialization</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    MERN Stack Development
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon.ArrowUpRight className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-xs text-ink/50">Looking for</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    Internships & Projects
                  </p>
                </div>
              </div>

            </div>

            {/* Contact CTA */}
            <div className="mt-8 rounded-2xl bg-accent p-5 text-onaccent">
              <p className="text-sm text-onaccent/75">
                Let's connect and work together
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-flex items-center gap-2 font-semibold"
              >
                Contact Me
                <Icon.ArrowUpRight className="h-5 w-5" />
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mx-auto mt-24 max-w-[1200px] border-t border-accent/20 pt-7">
        <p className="text-sm text-ink/55">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </section>
  );
}
