
import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-ink/10 bg-paper transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      <Link to={`/blogs/${blog.slug}`}>
        <div className="relative h-52 overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <span className="absolute left-4 top-4 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-onaccent">
            {blog.category}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-3 flex gap-3 text-xs text-ink/50">
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>

        <Link to={`/blogs/${blog.slug}`}>
          <h3 className="mb-3 text-xl font-semibold text-ink transition-colors group-hover:text-accent">
            {blog.title}
          </h3>
        </Link>

        <p className="mb-5 line-clamp-3 text-sm leading-6 text-ink/60">
          {blog.excerpt}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {blog.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/10 px-3 py-1 text-xs text-ink/60"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          to={`/blogs/${blog.slug}`}
          className="inline-flex items-center gap-2 font-semibold text-accent transition-all hover:gap-4"
        >
          Read Article <span>→</span>
        </Link>
      </div>
    </article>
  );
}
