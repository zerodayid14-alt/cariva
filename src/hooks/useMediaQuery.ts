// Hook for responsive media queries

import { useEffect, useState } from 'react';

const breakpoints = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

type Breakpoint = keyof typeof breakpoints;

export function useMediaQuery(breakpoint: Breakpoint | number): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQueryStr =
      typeof breakpoint === 'number'
        ? `(min-width: ${breakpoint}px)`
        : `(min-width: ${breakpoints[breakpoint]}px)`;

    const mediaQuery = window.matchMedia(mediaQueryStr);
    setMatches(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setMatches(e.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [breakpoint]);

  return matches;
}

// Shorthand hooks for common breakpoints
export function useIsMobile() {
  return !useMediaQuery('md');
}

export function useIsTablet() {
  return useMediaQuery('md') && !useMediaQuery('lg');
}

export function useIsDesktop() {
  return useMediaQuery('lg');
}
