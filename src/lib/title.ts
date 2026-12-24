import { useEffect } from 'react';

const SITE = 'beta-iota-lambda';

/** Name the browser tab (and history entry) after the page. */
export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — olympiad physics`;
  }, [title]);
}
