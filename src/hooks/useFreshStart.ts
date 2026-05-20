import { useEffect } from "react";
import { scrollToPageTop } from "./useLenis";

export { scrollToPageTop };

export function useFreshStart() {
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    scrollToPageTop();
  }, []);
}
