import { useState, useEffect } from 'react';

export const useAsyncLoader = (delay = 1800) => {
  const [loading, setLoading] = useState(true);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const triggerProgressIndicator = (callback) => {
    setIsNavigating(true);
    setTimeout(() => {
      setIsNavigating(false);
      callback();
    }, 1200);
  };

  return { loading, isNavigating, triggerProgressIndicator };
};