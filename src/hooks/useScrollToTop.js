import { useEffect } from "react";

export function useScrollToTop(dependencies) {
  useEffect(() => {
    // We use a tiny timeout to ensure the browser has painted the new DOM,
    // which circumvents native scroll anchoring that sometimes blocks synchronous scrolls.
    const timer = setTimeout(() => {
      // Attempt standard scrollTo methods
      window.scrollTo(0, 0);
      document.getElementById("main-content")?.scrollTo(0, 0);

      // Fallbacks for various browser quirks / scroll containers
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      const main = document.getElementById("main-content");
      if (main) main.scrollTop = 0;
    }, 10);
    
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
