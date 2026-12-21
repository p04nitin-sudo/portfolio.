
export default function TableOfContents({ content }) {
  if (!content?.length) return null;

  return (
    <aside className="rounded-2xl border border-ink/10 bg-paper p-5">
      <h3 className="mb-4 font-bold text-ink">
        Table of Contents
      </h3>

      <ul className="space-y-3">
        {content.map((item, index) => (
          <li key={index}>
            <a
              href={`#section-${index}`}
              className="text-sm text-ink/60 transition-colors hover:text-accent"
            >
              {item.heading}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
