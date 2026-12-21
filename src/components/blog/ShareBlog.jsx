
export default function ShareBlog({ blog }) {
  const shareArticle = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.excerpt,
          url,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Sharing failed:", error);
        }
      }
    } else {
      await navigator.clipboard.writeText(url);
      alert("Article link copied!");
    }
  };

  return (
    <button
      onClick={shareArticle}
      className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
    >
      ↗ Share Article
    </button>
  );
}
