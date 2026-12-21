
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-5 text-center text-ink">

      <div>
        <p className="mb-4 text-8xl font-black text-accent">
          404
        </p>

        <h1 className="mb-4 text-3xl font-bold">
          Page Not Found
        </h1>

        <p className="mb-8 text-ink/60">
          Sorry! The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block rounded-full bg-accent px-7 py-3 font-semibold text-onaccent transition-transform hover:-translate-y-1"
        >
          Back to Home
        </Link>
      </div>

    </main>
  );
}
