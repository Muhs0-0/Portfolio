import { useEffect } from "react";
import { NAME } from "../config/site";

/** Sets the browser tab title for the current page. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${NAME}` : `${NAME} — Founder, CEO & CTO`;
  }, [title]);
}
