import { useState, useEffect, useRef } from "react";

export const useReveal = (threshold = 0.1, margin = "0px") => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    // 1. Capture the current ref value inside the effect
    const el = ref.current;
    if (!el) return;

    // 2. Instantiate the observer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el); // Clean up immediately on match
        }
      },
      { threshold, rootMargin: margin }
    );

    observer.observe(el);

    // 3. Clean up only the specific element to avoid race conditions
    return () => {
      observer.unobserve(el);
    };
    // 4. Leave array empty if these values don't dynamically change mid-lifecycle
  }, []); 

  return [ref, isVisible];
};
