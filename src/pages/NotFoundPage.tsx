import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFoundPage() {
  usePageMeta("Page not found", "This page doesn't exist.");
  return (
    <div className="container-x py-28 md:py-40">
      <h1 className="text-5xl font-extrabold md:text-6xl">This page doesn’t exist.</h1>
      <p className="mt-4 max-w-xl text-lg text-slate">The link may be out of date. Everything on the site is reachable from these pages:</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">Go to the homepage</Link>
        <Link to="/shopify-projects" className="btn btn-ghost">Shopify projects</Link>
        <Link to="/frontend-projects" className="btn btn-ghost">Front-end projects</Link>
      </div>
    </div>
  );
}
