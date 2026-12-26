import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { buttonClass } from "../components/ui/button";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <section className="shell flex min-h-[80svh] flex-col items-center justify-center pt-24 pb-16 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The link may be broken, or the page may have moved.
      </p>
      <Link to="/" className={buttonClass("primary", "mt-8")}>
        <ArrowLeft size={16} />
        Back to home
      </Link>
    </section>
  );
}
