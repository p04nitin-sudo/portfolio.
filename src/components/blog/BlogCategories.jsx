
export default function BlogCategories({
  categories,
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
            activeCategory === category
              ? "border-accent bg-accent text-onaccent"
              : "border-ink/15 text-ink/70 hover:border-accent hover:text-accent"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
