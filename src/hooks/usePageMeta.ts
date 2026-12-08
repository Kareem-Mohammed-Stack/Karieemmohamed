import { useEffect } from "react";

const SITE = "Kareem Mohamed";

/** Sets the document title and meta description for the current route. */
export function usePageMeta(title: string | null, description: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Shopify & Front-end Developer`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
