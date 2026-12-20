
import { skills } from "../data.js";

const categoryIcons = {
  Frontend: "◈",
  Backend: "⌘",
  "Data and tools": "▤",
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-paper px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Section heading */}
        <div className="mb-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            My Technical Arsenal
          </p>

          <h2 className="font-display text-5xl font-medium tracking-tight md:text-7xl">
            Skills & <span className="text-accent">Expertise.</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-ink/60">
            Technologies and tools I use to build modern,
            responsive and scalable web applications.
          </p>
        </div>

        {/* Dashboard cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {skills.map((category, index) => (
            <div
              key={category.group}
              className="group rounded-2xl border border-ink/10
              bg-raised p-7 transition-all duration-300
              hover:-translate-y-2 hover:border-accent/40
              hover:shadow-xl hover:shadow-accent/10"
            >

              {/* Card header */}
              <div className="mb-7 flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center
                rounded-xl bg-accent/10 text-2xl text-accent
                transition-transform duration-300 group-hover:scale-110">
                  {categoryIcons[category.group] || "✦"}
                </div>

                <span className="rounded-full bg-accent/10 px-3 py-1
                text-xs font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>

              {/* Category name */}
              <h3 className="font-display text-2xl font-semibold">
                {category.group}
              </h3>

              <p className="mt-2 text-sm text-ink/50">
                {category.items.length} technologies
              </p>

              {/* Skills */}
              <div className="mt-7 flex flex-wrap gap-2">

                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-ink/10
                    bg-paper px-3 py-2 text-sm text-ink/80
                    transition-all duration-200
                    hover:border-accent hover:bg-accent
                    hover:text-onaccent"
                  >
                    {item}
                  </span>
                ))}

              </div>

              {/* Bottom line */}
              <div className="mt-8 h-1 w-full overflow-hidden
              rounded-full bg-ink/5">
                <div className="h-full w-1/3 rounded-full
                bg-accent transition-all duration-500
                group-hover:w-full" />
              </div>

            </div>
          ))}

        </div>

        {/* Bottom message */}
        <div className="mt-10 rounded-2xl border border-ink/10
        bg-raised p-6 md:p-8">

          <p className="text-sm font-semibold uppercase
          tracking-widest text-accent">
            Always Learning
          </p>

          <h3 className="mt-3 font-display text-2xl md:text-3xl">
            Learning, building and improving every day.
          </h3>

          <p className="mt-3 max-w-2xl text-ink/60">
            I continuously explore new technologies, improve
            my coding practices and work on projects to
            strengthen my development skills.
          </p>

        </div>

      </div>
    </section>
  );
}
