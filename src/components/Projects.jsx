
import { useState } from "react";
import { projects } from "../data.js";
import { Icon } from "./Icons.jsx";

const categories = ["All", "Full Stack", "Frontend", "AI"];

function getCategory(project) {
  if (project.stack.some((item) => item.toLowerCase().includes("openai"))) {
    return "AI";
  }

  if (
    project.stack.some((item) =>
      ["node.js", "express", "mongodb", "socket.io", "stripe"].includes(
        item.toLowerCase()
      )
    )
  ) {
    return "Full Stack";
  }

  return "Frontend";
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => getCategory(project) === activeCategory
        );

  return (
    <section
      id="work"
      className="bg-paper px-6 py-20 text-ink transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* HEADER */}
        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Portfolio / Projects
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-5xl font-medium tracking-tight md:text-7xl">
              Selected Works<span className="text-accent">.</span>
            </h2>

            <p className="max-w-sm text-sm leading-6 text-ink/60">
              A collection of projects where ideas meet creativity,
              technology and problem-solving.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3 text-sm text-ink/55">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {projects.length} Projects Showcased
          </div>
        </div>

        {/* FILTERS */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "border-accent bg-accent text-onaccent"
                  : "border-accent/20 bg-raised text-ink hover:border-accent hover:text-accent"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* COMPACT PROJECT GRID */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProjects.map((project, index) => (
            <article
              key={project.name}
              className="group relative overflow-hidden rounded-2xl border border-accent/15 bg-raised p-5 shadow-lg shadow-accent/5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
            >
              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

              <div className="relative">

                {/* Top */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-widest text-accent">
                    PROJECT {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[10px] font-medium text-accent">
                    {getCategory(project)}
                  </span>
                </div>

                {/* Title */}
                <div className="mt-6 flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-accent">
                    {project.name}
                  </h3>

                  <span className="shrink-0 text-xs text-ink/45">
                    {project.year}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3 min-h-16 text-sm leading-6 text-ink/65">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5">
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-ink/45">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-accent/15 bg-accent/5 px-2.5 py-1.5 text-[11px] font-medium text-ink/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-accent/15 pt-4">

                  {project.live && project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-onaccent transition-all hover:brightness-90"
                    >
                      Live Demo
                      <Icon.ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <Icon.Github className="h-4 w-4" />
                      GitHub
                      <Icon.ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                </div>
              </div>
            </article>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-12 rounded-2xl border border-accent/20 bg-raised p-7 text-center shadow-lg shadow-accent/5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            What's Next?
          </p>

          <h3 className="mt-3 font-display text-2xl font-medium text-ink md:text-3xl">
            More ideas. More projects.
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-ink/60">
            Always learning, building and exploring new technologies
            to create better digital experiences.
          </p>
        </div>

      </div>
    </section>
  );
}
