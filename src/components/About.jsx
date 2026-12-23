
import { useState } from "react";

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
      className="relative overflow-hidden px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16">
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-10 bg-accent" />
            Get to know me
          </p>

          <h2 className="max-w-4xl font-display text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
            More than just code.
            <span className="text-accent">
              {" "}A developer in progress.
            </span>
          </h2>
        </div>

        <div className="grid gap-14 md:grid-cols-12">
          {/* Introduction */}
          <div className="md:col-span-5">
            <div className="rounded-3xl border border-ink/10 bg-ink/[0.03] p-7 md:p-9">

              {/* Full Profile Image */}
              <div className="mb-8 overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 shadow-lg">
                <img
                  src="/about-profile.webp"
                  alt="Nitin Pandey"
                  className="block h-auto w-full object-contain object-center"
                />
              </div>

              <div className="mb-8 flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-onaccent">
                  <span className="font-display text-xl font-bold">
                    NP
                  </span>
                </div>

                <span className="rounded-full border border-accent/30 px-4 py-2 text-xs font-medium text-accent">
                  MERN Stack Developer
                </span>
              </div>

              <h3 className="mb-4 font-display text-3xl font-semibold">
                Hello, I'm Nitin Pandey.
              </h3>

              <p className="mb-6 leading-8 text-ink/70">
                I'm a Full-Stack Web Developer and BCA student
                passionate about creating modern and meaningful
                digital experiences.
              </p>

              <p className="leading-8 text-ink/70">
                I enjoy transforming ideas into functional web
                applications, working across frontend and backend
                technologies, and continuously improving my
                development skills through practical projects.
              </p>

              <div className="mt-9 border-t border-ink/10 pt-6">
                <p className="mb-3 text-sm text-ink/50">
                  Currently focused on
                </p>

                <p className="font-display text-lg font-medium">
                  Full-Stack Development & Real-World Projects
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="mt-5 flex items-center gap-5 rounded-3xl border border-ink/10 p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <span className="text-xl font-bold">BCA</span>
              </div>

              <div>
                <p className="text-sm text-ink/50">Education</p>

                <h4 className="font-display text-lg font-semibold">
                  Bachelor of Computer Applications
                </h4>

                <p className="text-sm text-ink/60">
                  Expected Graduation: 2027
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="md:col-span-7">
            <div className="mb-12">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-ink/50">
                My Development Journey
              </p>

              <p className="text-xl leading-[1.8] text-ink/80 md:text-2xl">
                I believe great development is not just about
                writing code. It's about understanding problems,
                finding better solutions and creating experiences
                that people enjoy using.
              </p>

              <p className="mt-6 text-lg leading-[1.8] text-ink/65">
                My primary focus is the MERN stack. From designing
                responsive interfaces with React to building
                backend APIs with Node.js and managing data with
                MongoDB, I enjoy exploring every part of web
                development.
              </p>
            </div>

            {/* Technologies */}
            <div className="mb-14">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold">
                  Technologies I Work With
                </h3>

                <span className="text-sm text-ink/40">
                  My toolkit
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink/15 px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-onaccent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h3 className="mb-6 font-display text-2xl font-semibold">
                What I Bring to the Table
              </h3>

              <div className="space-y-3">
                {highlights.map((item, index) => (
                  <div
                    key={item.number}
                    onMouseEnter={() => setActiveCard(index)}
                    onMouseLeave={() => setActiveCard(null)}
                    className={`rounded-2xl border p-6 transition-all duration-300 ${
                      activeCard === index
                        ? "translate-x-1 border-accent bg-accent/[0.06]"
                        : "border-ink/10"
                    }`}
                  >
                    <div className="flex items-start gap-5">
                      <span className="font-display text-sm text-accent">
                        {item.number}
                      </span>

                      <div className="flex-1">
                        <h4 className="mb-2 font-display text-xl font-semibold">
                          {item.title}
                        </h4>

                        <p className="text-sm leading-7 text-ink/60">
                          {item.description}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 text-xl text-accent transition-transform duration-300 ${
                          activeCard === index ? "rotate-45" : ""
                        }`}
                      >
                        ↗
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 border-t border-ink/15 pt-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <p className="max-w-2xl font-display text-2xl font-medium md:text-3xl">
              Learning. Building. Improving. One project at a time.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 self-start rounded-full bg-accent px-6 py-3 font-medium text-onaccent transition-transform hover:-translate-y-1 md:self-auto"
            >
              Let's Connect
              <span className="text-lg">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
