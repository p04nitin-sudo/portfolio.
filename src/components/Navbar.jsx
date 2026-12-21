import { useEffect, useState } from "react";
import { profile, navLinks } from "../data.js";
import { Link, useLocation } from "react-router-dom";
import useActiveSection from "../hooks/useActiveSection.js";
import ThemeToggle from "./ThemeToggle.jsx";
import { Icon } from "./Icons.jsx";

export default function Navbar({
  theme,
  onToggleTheme,
  onPreviewResume,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const active = useActiveSection(navLinks.map((l) => l.id), location.pathname);

  const isBlogPage =
    location.pathname === "/blogs" ||
    location.pathname.startsWith("/blogs/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  const handlePreview = () => {
    setMenuOpen(false);
    onPreviewResume();
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${scrolled || menuOpen
          ? "border-ink/10 bg-paper/80 backdrop-blur-md"
          : "border-transparent"
        }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6"
        aria-label="Main"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm text-onaccent">
            {initials}
          </span>

          <span className="hidden sm:inline">
            {profile.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`/#${l.id}`}
                aria-current={
                  !isBlogPage && active === l.id ? "page" : undefined
                }
                className={`font-display text-[15px] underline-offset-[10px] transition-colors hover:text-accent ${!isBlogPage && active === l.id
                    ? "text-accent underline decoration-2"
                    : "text-ink/80"
                  }`}
              >
                {l.label}
              </a>
            </li>
          ))}

          {/* Blogs Link */}
          <li>
            <Link
              to="/blogs"
              aria-current={isBlogPage ? "page" : undefined}
              className={`font-display text-[15px] underline-offset-[10px] transition-colors hover:text-accent ${isBlogPage
                  ? "text-accent underline decoration-2"
                  : "text-ink/80"
                }`}
            >
              Blogs
            </Link>
          </li>
        </ul>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle
            theme={theme}
            onToggle={onToggleTheme}
          />

          <button
            type="button"
            onClick={handlePreview}
            className="hidden items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 font-display text-[15px] font-medium transition-colors hover:bg-ink hover:text-paper md:inline-flex"
          >
            <Icon.ArrowUpRight className="h-4 w-4" />
            Resume
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <Icon.Close className="h-5 w-5" />
            ) : (
              <Icon.Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <ul className="flex flex-col gap-1 border-t border-ink/10 px-6 pb-6 pt-3 md:hidden">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`/#${l.id}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-display text-2xl font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}

          {/* Mobile Blogs Link */}
          <li>
            <Link
              to="/blogs"
              onClick={() => setMenuOpen(false)}
              className={`block py-3 font-display text-2xl font-medium ${isBlogPage ? "text-accent" : ""
                }`}
            >
              Blogs
            </Link>
          </li>

          {/* Preview Resume */}
          <li>
            <button
              type="button"
              onClick={handlePreview}
              className="flex w-full items-center gap-2 py-3 text-left font-display text-2xl font-medium text-accent"
            >
              <Icon.ArrowUpRight className="h-6 w-6" />
              Preview Resume
            </button>
          </li>

          {/* Download Resume */}
          <li>
            <a
              href={profile.resume}
              download
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 py-3 font-display text-lg font-medium"
            >
              <Icon.Download className="h-5 w-5" />
              Download Resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}