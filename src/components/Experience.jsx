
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
      className="px-6 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-[1400px] items-start gap-12 lg:grid-cols-12">

        {/* LEFT SIDE: EXPERIENCE & EDUCATION */}
        <div className="lg:col-span-8">
          <h2 className="mb-14 font-display text-4xl font-semibold md:text-5xl">
            Experience & Education
          </h2>

          <ol className="space-y-14 border-l border-ink/20 pl-8">
            {experience.map((item) => (
              <li key={item.role} className="relative">

                <span className="absolute -left-[2.4rem] top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-paper" />

                <p className="font-display text-ink/60">
                  {item.period}
                </p>

                <h3 className="mt-2 font-display text-2xl font-medium md:text-3xl">
                  {item.role}
                </h3>

                <p className="text-lg text-accent">
                  {item.org}
                </p>

                <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink/80 marker:text-accent">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>

              </li>
            ))}
          </ol>
        </div>

        {/* RIGHT SIDE: DSA CARD */}
        <div className="lg:col-span-4">
          <div className="rounded-[2rem] border border-ink/10 bg-raised p-7 shadow-xl md:p-9">

            <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-5 py-2.5 text-xs font-bold tracking-wider text-accent">
              TECHNICAL LEARNING
            </span>

            <h3 className="mt-9 font-display text-3xl font-semibold leading-tight">
              Data Structures & Algorithms
            </h3>

            <p className="mt-6 text-base leading-8 text-ink/65">
              Building a strong foundation in DSA through
              consistent learning, logical thinking and
              problem-solving practice.
            </p>

            {/* CORE CONCEPTS */}
            <div className="mt-10">
              <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-ink/50">
                CORE CONCEPTS
              </h4>

              <div className="flex flex-wrap gap-2.5">
                {dsaTopics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-ink/10 bg-ink/[0.04] px-4 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="my-9 border-t border-ink/10" />

            {/* LEARNING FOCUS */}
            <div>
              <h4 className="font-semibold">
                Learning Focus
              </h4>

              <p className="mt-4 text-sm leading-8 text-ink/60">
                Improving problem-solving skills, understanding
                algorithms and writing optimized code.
              </p>
            </div>

            {/* CURRENTLY LEARNING */}
            <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/[0.07] p-5">
              <h4 className="font-semibold text-accent">
                Currently Learning
              </h4>

              <p className="mt-3 text-sm leading-7 text-ink/70">
                Practicing DSA problems, understanding algorithm
                complexity and strengthening problem-solving
                fundamentals.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
