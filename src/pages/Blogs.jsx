
import { useMemo, useState } from "react";

import { blogs, categories } from "../data/blogs.js";

import BlogCard from "../components/blog/BlogCard.jsx";
import BlogSearch from "../components/blog/BlogSearch.jsx";
import BlogCategories from "../components/blog/BlogCategories.jsx";
import FeaturedBlog from "../components/blog/FeaturedBlog.jsx";

export default function Blogs() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const featuredBlog = blogs.find((blog) => blog.featured);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" ||
        blog.category === activeCategory;

      const query = search.toLowerCase();

      const matchesSearch =
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        );

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <main className="min-h-screen bg-paper px-5 pb-20 pt-32 text-ink md:px-10">

      <div className="mx-auto max-w-[1200px]">

        {/* Page Heading */}
        <section className="mb-14">
          <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-accent">
            My Writing Space
          </p>

          <h1 className="mb-5 text-5xl font-bold tracking-tight md:text-7xl">
            Blogs & <span className="text-accent">Articles.</span>
          </h1>

          <p className="max-w-2xl leading-7 text-ink/60">
            Thoughts, tutorials and experiences about web development,
            programming and technologies I'm learning.
          </p>
        </section>

        {/* Featured Blog */}
        {featuredBlog && (
          <section className="mb-16">
            <FeaturedBlog blog={featuredBlog} />
          </section>
        )}

        {/* Search and Categories */}
        <section className="mb-10 space-y-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <h2 className="text-2xl font-bold">
              Explore Articles
            </h2>

            <BlogSearch
              search={search}
              setSearch={setSearch}
            />
          </div>

          <BlogCategories
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        </section>

        {/* Blog Count */}
        <div className="mb-6 text-sm text-ink/50">
          Showing {filteredBlogs.length} articles
        </div>

        {/* Blog Cards */}
        {filteredBlogs.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-ink/10 py-20 text-center">
            <h3 className="mb-3 text-2xl font-bold">
              No Articles Found
            </h3>

            <p className="text-ink/50">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-5 rounded-full bg-accent px-6 py-3 text-onaccent"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
