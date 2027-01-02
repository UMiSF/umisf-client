import { useEffect, useRef, useState } from "react";

const canObserve = () => typeof window.IntersectionObserver === "function";

// True once the element has scrolled into view. Without browser support it is
// true from the start, so content is never left hidden.
const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(() => !canObserve());

  useEffect(() => {
    if (isInView || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isInView, threshold]);

  return [ref, isInView];
};

export default useInView;
