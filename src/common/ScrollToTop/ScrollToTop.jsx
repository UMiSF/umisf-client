import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Opens each page at the top; Back and Forward keep the browser's position.
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, navigationType]);

  return null;
};

export default ScrollToTop;
