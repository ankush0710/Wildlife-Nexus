import { useEffect, useState } from "react";

function computePageSize(base, md, lg) {
  if (typeof window === "undefined") return lg;
  if (window.innerWidth >= 1024) return lg;
  if (window.innerWidth >= 768) return md;
  return base;
}

/**
 * Returns a responsive number of cards per page based on Tailwind breakpoints.
 */
export function useResponsivePageSize({ base = 3, md = 2, lg = 3 } = {}) {
  const [cardsPerPage, setCardsPerPage] = useState(() =>
    computePageSize(base, md, lg),
  );

  useEffect(() => {
    const handleResize = () => setCardsPerPage(computePageSize(base, md, lg));
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [base, md, lg]);

  return cardsPerPage;
}
