
import { useState } from "react";
import { profile, about } from "../data.js";

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "Git & GitHub",
  "REST APIs",
];

const highlights = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive and interactive interfaces using React.js, JavaScript and Tailwind CSS.",
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Developing REST APIs and server-side applications using Node.js, Express.js and MongoDB.",
  },
  {
    number: "03",
    title: "Continuous Learning",
    description:
      "Exploring new technologies, improving problem-solving skills and building practical projects.",
  },
];

export default function About() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-paper px-6 py-24 text-ink transition-colors duration-500 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-16">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-10 bg-accent" />
            About Me
          </p>

          <h2 className="max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            A little introduction
            <span className="text-accent"> about myself.</span>
          </h2>
        </div>

        {/* Main profile layout */}
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">

          {/* Profile Image */}
          <div className="relative mx-auto w-full max-w-md">

            <div className="absolute -inset-3 rounded-[32px] border border-accent/30 rotate-3 transition-transform duration-500 hover:rotate-0" />

            <div className="relative overflow-hidden rounded-[28px] border border-ink/10 bg-raised shadow-2xl shadow-ink/10">

              <img
                src={profile.photo}
                alt={profile.photoAlt}
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-7 pt-24">
                <p className="text-2xl font-semibold text-white">
                  {profile.name}
                </p>

                <p className="mt-2 text-sm text-white/75">
                  {profile.role}
                </p>
              </div>
            </div>

            {/* Availability */}
            <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl border border-ink/10 bg-raised px-5 py-4 shadow-xl shadow-ink/10 md:-right-8">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
              </span>

              <span className="text-sm font-medium text-ink">
                {profile.status}
              </span>
            </div>
          </div>

          {/* Introduction */}
          <div className="pt-5 md:pt-0">

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              Hello, I'm
            </p>

            <h3 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Nitin Pandey
            </h3>

            <p className="mt-4 text-xl font-medium text-accent">
              Full-Stack Developer
            </p>

            <div className="my-8 h-px w-20 bg-accent/50" />

            <p className="text-lg leading-8 text-ink/75">
              {profile.intro}
            </p>

            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="mt-5 leading-8 text-ink/65"
              >
                {paragraph}
              </p>
            ))}

            {/* Personal details */}
            <div className="mt-9 grid gap-5 sm:grid-cols-2">

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-ink/45">
                  Location
                </p>

                <p className="font-medium">
                  {profile.location}
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-ink/45">
                  Education
                </p>

                <p className="font-medium">
                  Bachelor of Computer Applications
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-ink/45">
                  Focus
                </p>

                <p className="font-medium">
                  MERN Stack Development
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-ink/45">
                  Email
                </p>

                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-medium transition-colors hover:text-accent"
                >
                  {profile.email}
                </a>
              </div>

            </div>

            {/* Social links */}
            <div className="mt-9 flex flex-wrap gap-3">

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-onaccent transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20"
              >
                GitHub ↗
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
              >
                LinkedIn ↗
              </a>

              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
              >
                Resume ↓
              </a>

            </div>
          </div>
        </div>

        {/* Technologies */}
        <div className="mt-32 border-t border-ink/10 pt-14">

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                My Toolkit
              </p>

              <h3 className="font-display text-3xl font-semibold md:text-4xl">
                Technologies I Work With
              </h3>
            </div>

            <p className="text-sm text-ink/50">
              Tools & Technologies
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ink/15 bg-raised/50 px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-onaccent"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-24">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            What I Do
          </p>

          <h3 className="mb-10 font-display text-3xl font-semibold md:text-4xl">
            What I Bring to the Table
          </h3>

          <div className="grid gap-5 md:grid-cols-3">

            {highlights.map((item, index) => (
              <div
                key={item.number}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                className={`group rounded-3xl border p-7 transition-all duration-300 ${
                  activeCard === index
                    ? "border-accent bg-accent/[0.07] -translate-y-2 shadow-xl shadow-accent/10"
                    : "border-ink/10 bg-raised/40 hover:border-accent/40"
                }`}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-accent">
                    {item.number}
                  </span>

                  <span className="text-xl text-accent transition-transform duration-300 group-hover:rotate-45">
                    ↗
                  </span>
                </div>

                <h4 className="mb-4 font-display text-xl font-semibold">
                  {item.title}
                </h4>

                <p className="text-sm leading-7 text-ink/60">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-ink/15 pt-10 md:flex-row md:items-center">

          <div>
            <p className="mb-2 text-sm text-ink/50">
              Have a project in mind?
            </p>

            <h3 className="font-display text-2xl font-semibold md:text-3xl">
              Let's create something great together.
            </h3>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 self-start rounded-full bg-accent px-7 py-4 text-sm font-semibold text-onaccent transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/20 md:self-auto"
          >
            Let's Connect
            <span className="text-lg">↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}
