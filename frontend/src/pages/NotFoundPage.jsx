import { ArrowLeft, SearchX } from "lucide-react";
import { Link } from "react-router-dom";

import Button from "../components/common/Button";

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--surface)] px-6 text-[var(--text-primary)]">
      <section className="relative w-full max-w-md overflow-hidden rounded-[2.5rem] border border-[var(--border-soft)] bg-[var(--panel)] p-8 text-center shadow-sm">
        <div className="pointer-events-none absolute right-[-5rem] top-[-5rem] h-52 w-52 rounded-full bg-[#A7F36F]/20 blur-[90px]" />

        <div className="relative">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-[#A7F36F] text-black">
            <SearchX size={28} />
          </div>

          <p className="mt-6 font-display text-7xl font-black tracking-[-0.08em] text-[var(--text-primary)]">
            404
          </p>

          <h1 className="mt-3 font-display text-3xl font-black tracking-[-0.05em] text-[var(--text-primary)]">
            Page not found
          </h1>

          <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
            The page you requested does not exist, was moved, or you do not have
            access to it.
          </p>

          <Link to="/">
            <Button className="mt-7 bg-[#A7F36F] text-black hover:bg-white">
              <ArrowLeft size={17} />
              Back to Home
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NotFoundPage;
