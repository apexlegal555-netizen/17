import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export interface HomeScrollState {
  scrollToSection?: string;
}

export function useSectionNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const scrollToSection = useSmoothScroll();

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (location.pathname === "/") {
        scrollToSection(sectionId);
        return;
      }

      navigate("/", {
        state: { scrollToSection: sectionId } satisfies HomeScrollState,
      });
    },
    [location.pathname, navigate, scrollToSection],
  );

  const navigateToRoute = useCallback(
    (href: string) => {
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [navigate],
  );

  const navigateHome = useCallback(() => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    navigate("/");
  }, [location.pathname, navigate]);

  return {
    navigateHome,
    navigateToRoute,
    navigateToSection,
  };
}
