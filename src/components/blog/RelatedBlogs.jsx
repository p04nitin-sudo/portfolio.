
import { Link } from "react-router-dom";
import { blogs } from "../../data/blogs.js";

export default function RelatedBlogs({ currentBlog }) {
  const related = blogs
    .filter(
      (blog) =>
        blog.id !== currentBlog.id &&
        blog.category === currentBlog.category
    )
    .slice(0, 3);

  if (!related.length) return null;

  return (
    <section className="mt-16">
      <h2 className="mb-7 text-3xl font-bold text-ink">
        Related Articles
      </h2>

      <div className="grid gap-5 md:grid-cols-3">
        {related.map((blog) => (
          <Link
            key={blog.id}
            to={`/blogs/${blog.slug}`}
            className="group overflow-hidden rounded-2xl border border-ink/10 bg-paper"
          >
            <div className="h-40 overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-4">
              <p className="mb-2 text-xs text-accent">
                {blog.category}
              </p>

              <h3 className="font-semibold text-ink transition-colors group-hover:text-accent">
                {blog.title}
              </h3>

              <p className="mt-2 text-xs text-ink/50">
                {blog.readTime}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
