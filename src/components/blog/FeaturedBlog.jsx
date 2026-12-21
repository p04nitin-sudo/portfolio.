
import { Link } from "react-router-dom";

export default function FeaturedBlog({ blog }) {
  if (!blog) return null;

  return (
    <section className="overflow-hidden rounded-3xl border border-ink/10 bg-paper">
      <div className="grid md:grid-cols-2">

        <div className="min-h-64 overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="h-full min-h-64 w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-center p-7 md:p-10">
          <span className="mb-4 w-fit rounded-full bg-accent px-4 py-2 text-xs font-semibold text-onaccent">
            FEATURED ARTICLE
          </span>

          <p className="mb-3 text-sm text-ink/50">
            {blog.category} • {blog.readTime}
          </p>

          <h2 className="mb-4 text-3xl font-bold text-ink md:text-4xl">
            {blog.title}
          </h2>

          <p className="mb-6 leading-7 text-ink/60">
            {blog.excerpt}
          </p>

          <Link
            to={`/blogs/${blog.slug}`}
            className="w-fit rounded-full bg-accent px-6 py-3 font-semibold text-onaccent transition-transform hover:-translate-y-1"
          >
            Read Featured Article →
          </Link>
        </div>

      </div>
    </section>
  );
}
