
import { experience } from "../data.js";

const dsaTopics = [
  "Arrays & Strings",
  "Linked Lists",
  "Stacks & Queues",
  "Searching & Sorting",
  "Recursion",
  "Time & Space Complexity",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-paper px-6 py-24 text-ink transition-colors duration-300 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            My Journey
          </p>

          <h2 className="max-w-3xl font-display text-5xl font-medium leading-tight tracking-tight md:text-7xl">
            Experience and Education
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-12">

          {/* LEFT SIDE */}
          <div className="lg:col-span-7">
            <h3 className="mb-10 font-display text-2xl font-semibold">
              Experience & Education
            </h3>

            <ol className="space-y-12 border-l border-accent/30 pl-8">
              {experience.map((item, index) => (
                <li key={item.role + index} className="relative">
                  <span className="absolute -left-[2.4rem] top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-paper" />

                  <p className="font-display text-sm text-ink/60">
                    {item.period}
                  </p>

                  <h4 className="mt-2 font-display text-2xl font-medium md:text-3xl">
                    {item.role}
                  </h4>

                  <p className="mt-1 text-lg text-accent">
                    {item.org}
                  </p>

                  <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink/80 marker:text-accent">
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          {/* RIGHT SIDE - DSA CARD */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-accent/20 bg-raised p-7 shadow-xl shadow-accent/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/15 md:p-9">

              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />

              <div className="relative">

                {/* Card Header */}
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-accent">
                    Technical Learning
                  </span>

                  <span className="flex items-center gap-2 text-xs font-semibold text-accent">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    Ongoing
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-8 font-display text-3xl font-semibold text-ink">
                  Data Structures & Algorithms
                </h3>

                <p className="mt-4 text-base leading-7 text-ink/65">
                  Building a strong foundation in DSA through consistent
                  learning, logical thinking and problem-solving practice.
                </p>

                {/* Topics */}
                <div className="mt-8">
                  <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-ink/50">
                    Core Concepts
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {dsaTopics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-onaccent"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Learning Focus */}
                <div className="mt-8 border-t border-accent/20 pt-6">
                  <p className="text-sm font-semibold text-ink">
                    Learning Focus
                  </p>

                  <p className="mt-3 text-sm leading-7 text-ink/60">
                    Improving problem-solving skills, understanding
                    algorithm efficiency and writing optimized code.
                  </p>

                  <div className="mt-6 rounded-2xl border border-accent/20 bg-accent/10 p-4">
                    <p className="text-sm font-semibold text-accent">
                      Currently Learning
                    </p>
                    <p className="mt-1 text-xs text-ink/60">
                      Strengthening DSA fundamentals through practice.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
