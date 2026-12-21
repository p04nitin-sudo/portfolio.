
export default function BlogSearch({ search, setSearch }) {
  return (
    <div className="relative w-full max-w-md">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40">
        🔍
      </span>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search articles..."
        className="w-full rounded-full border border-ink/15 bg-paper py-3 pl-11 pr-5 text-sm text-ink outline-none transition focus:border-accent"
      />
    </div>
  );
}
