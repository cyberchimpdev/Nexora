import { Link } from "react-router-dom";
import Button from "../components/common/Button";

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-6">
      <section className="max-w-md rounded-2xl border border-borderSoft bg-white p-8 text-center shadow-sm">
        <p className="font-display text-6xl font-semibold text-primary">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-textSecondary">
          The page you requested does not exist or you do not have access to it.
        </p>

        <Link to="/">
          <Button className="mt-6">Back to Home</Button>
        </Link>
      </section>
    </main>
  );
}

export default NotFoundPage;
