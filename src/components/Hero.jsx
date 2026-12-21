
import { profile } from "../data.js";
import { Icon } from "./Icons.jsx";

export default function Hero({ onPreviewResume }) {
  const [firstName, ...rest] = profile.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pb-20 pt-16 md:pb-28 md:pt-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 top-40 h-96 w-96 rounded-full bg-accent/10 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          <div className="inline-flex items-center gap-3 rounded-full border border-ink/15 bg-raised px-4 py-2.5 shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]" />
            <span className="text-sm font-medium text-ink/80">
              {profile.status}
            </span>
          </div>

          <p className="mt-9 font-display text-sm font-bold uppercase tracking-[0.25em] text-accent">
            Hello, I'm
          </p>

          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {firstName}
            <span className="mt-2 block text-accent">
              {lastName}
            </span>
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="rounded-lg bg-accent/10 px-3 py-2 text-sm font-semibold text-accent">
              Full-Stack Developer
            </span>
            <span className="text-ink/30">|</span>
            <span className="text-sm font-medium text-ink/70">
              MERN Stack
            </span>
          </div>

          <p className="mt-7 max-w-xl text-base leading-8 text-ink/70 md:text-lg">
            {profile.intro}
          </p>

          <p className="mt-4 flex items-center gap-2 text-sm text-ink/60">
            <span className="text-accent">●</span>
            {profile.location}
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-onaccent shadow-lg shadow-accent/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              View My Projects
              <Icon.ArrowUpRight className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={onPreviewResume}
              className="inline-flex items-center gap-2 rounded-xl border border-ink/20 bg-raised px-6 py-3.5 font-semibold transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              Preview Resume
              <Icon.ArrowUpRight className="h-5 w-5" />
            </button>

            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-ink/20 px-6 py-3.5 font-semibold transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              <Icon.Download className="h-5 w-5" />
              Download CV
            </a>

          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-10 flex items-center gap-4">

            <span className="mr-1 text-sm font-medium text-ink/50">
              Find me on
            </span>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-ink/15 bg-raised p-3 transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              <Icon.Github className="h-5 w-5" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-ink/15 bg-raised p-3 transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              <Icon.Linkedin className="h-5 w-5" />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-xl border border-ink/15 bg-raised p-3 transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
            >
              <Icon.Mail className="h-5 w-5" />
            </a>

          </div>
        </div>

        {/* RIGHT PROGRAMMING IMAGES */}
        <div className="relative mx-auto w-full max-w-md lg:justify-self-end">

          <div className="absolute -inset-5 rounded-[2.5rem] bg-accent/10 blur-2xl" />

          <div className="relative grid grid-cols-2 gap-3">

            <div className="col-span-2 overflow-hidden rounded-[2rem] border border-ink/10 bg-raised p-2 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85"
                alt="Developer coding on laptop"
                className="h-56 w-full rounded-[1.5rem] object-cover"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-raised p-2 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=85"
                alt="Computer hardware and circuit board"
                className="h-36 w-full rounded-xl object-cover"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-raised p-2 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=85"
                alt="Technology team working together"
                className="h-36 w-full rounded-xl object-cover"
              />
            </div>

          </div>

          {/* TECH CARD */}
          <div className="relative mt-4 rounded-2xl border border-ink/10 bg-raised px-5 py-4 shadow-xl">
            <p className="text-xs font-medium text-ink/50">
              TECH STACK
            </p>
            <p className="mt-1 font-bold text-accent">
              React • Node • MongoDB
            </p>
          </div>

        </div>
      </div>

      {/* BOTTOM INFORMATION */}
      <div className="relative mx-auto mt-24 grid max-w-7xl grid-cols-2 gap-7 border-t border-ink/10 pt-9 md:grid-cols-4">

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
            Education
          </p>
          <p className="mt-2 font-bold">
            BCA Student
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
            Specialization
          </p>
          <p className="mt-2 font-bold">
            MERN Development
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
            Location
          </p>
          <p className="mt-2 font-bold">
            Lucknow, India
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
            Availability
          </p>
          <p className="mt-2 font-bold text-emerald-600">
            Open to Opportunities
          </p>
        </div>

      </div>
    </section>
  );
}
