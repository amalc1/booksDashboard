import { useEffect, useState } from "react";

interface UseResizeOptions {
  onResize?: (width: number) => void;
  onBelowBreakpoint?: () => void;
  onAboveBreakpoint?: () => void;
  breakpoint?: number;
}

export function useResize({
  onResize,
  onBelowBreakpoint,
  onAboveBreakpoint,
  breakpoint,
}: UseResizeOptions = {}) {
  const [width, setWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    let wasBelow = breakpoint ? width < breakpoint : false;

    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWidth(newWidth);
      onResize?.(newWidth);

      if (breakpoint) {
        const isBelow = newWidth < breakpoint;
        if (isBelow && !wasBelow) {
          onBelowBreakpoint?.();
        } else if (!isBelow && wasBelow) {
          onAboveBreakpoint?.();
        }
        wasBelow = isBelow;
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [breakpoint, onResize, onBelowBreakpoint, onAboveBreakpoint]);

  return width;
}
