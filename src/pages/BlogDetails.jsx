
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { blogs } from "../data/blogs.js";

import ReadingProgress from "../components/blog/ReadingProgress.jsx";
import TableOfContents from "../components/blog/TableOfContents.jsx";
import RelatedBlogs from "../components/blog/RelatedBlogs.jsx";
import ShareBlog from "../components/blog/ShareBlog.jsx";
import NotFound from "./NotFound.jsx";

export default function BlogDetails() {
  const { slug } = useParams();

  const blog = blogs.find((item) => item.slug === slug);

  const [bookmarked, setBookmarked] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("savedBlogs") || "[]"
      );

      return saved.includes(slug);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!blog) {
    return <NotFound />;
  }

  const toggleBookmark = () => {
    const saved = JSON.parse(
      localStorage.getItem("savedBlogs") || "[]"
    );

    const updated = bookmarked
      ? saved.filter((item) => item !== slug)
      : [...saved.filter((item) => item !== slug), slug];

    localStorage.setItem("savedBlogs", JSON.stringify(updated));
    setBookmarked(!bookmarked);
  };

  return (
    <>
      <ReadingProgress />

      <main className="min-h-screen bg-paper px-5 pb-20 pt-28 text-ink md:px-10">

        <article className="mx-auto max-w-[1000px]">

          {/* Back Link */}
          <Link
            to="/blogs"
            className="mb-10 inline-flex items-center gap-2 text-sm text-ink/60 hover:text-accent"
          >
            ← Back to Blogs
          </Link>

          {/* Article Header */}
          <header className="mb-10">
            <span className="mb-5 inline-block rounded-full bg-accent px-4 py-2 text-xs font-semibold text-onaccent">
              {blog.category}
            </span>

            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
              {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-ink/50">
              <span>{blog.date}</span>
              <span>•</span>
              <span>{blog.readTime}</span>
            </div>
          </header>

          {/* Cover Image */}
          <div className="mb-12 overflow-hidden rounded-3xl">
            <img
              src={blog.image}
              alt={blog.title}
              className="max-h-[500px] w-full object-cover"
            />
          </div>

          {/* Article Actions */}
          <div className="mb-10 flex flex-wrap items-center gap-3">
            <button
              onClick={toggleBookmark}
              className="rounded-full border border-ink/15 px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              {bookmarked ? "★ Bookmarked" : "☆ Bookmark"}
            </button>

            <ShareBlog blog={blog} />
          </div>

          {/* Article Content */}
          <div className="grid gap-10 md:grid-cols-[220px_1fr]">

            <div className="md:sticky md:top-24 md:self-start">
              <TableOfContents content={blog.content} />
            </div>

            <div className="min-w-0">
              <p className="mb-10 text-lg leading-8 text-ink/70">
                {blog.excerpt}
              </p>

              {blog.content.map((section, index) => (
                <section
                  key={index}
                  id={`section-${index}`}
                  className="mb-12 scroll-mt-28"
                >
                  <h2 className="mb-5 text-2xl font-bold md:text-3xl">
                    {section.heading}
                  </h2>

                  <p className="text-base leading-8 text-ink/70">
                    {section.text}
                  </p>
                </section>
              ))}

              <div className="mt-12 flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/10 px-4 py-2 text-sm text-ink/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <RelatedBlogs currentBlog={blog} />

        </article>
      </main>
    </>
  );
}
