import { useEffect, useRef, useState } from "react";

/**
 * useCountUp - animates a number from 0 to `end` when the ref element
 * scrolls into the viewport. Supports suffixes like "x", "%", "+".
 */
export function useCountUp(
  end: number,
  duration: number = 1200
): [React.RefObject<HTMLSpanElement | null>, string] {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started, end, duration]);

  return [ref, String(value)];
}

/**
 * AnimatedMetric - a component that renders an animated counting metric.
 * Pass the full string like "6x", "+30%", "58%", "6" and it extracts
 * the number, animates it, then re-appends the suffix.
 */
export function AnimatedMetric({
  value,
  className,
  style,
}: {
  value: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  // Extract prefix (+), number, and suffix (x, %)
  const match = value.match(/^([+\-]?)(\d+)(.*)/);
  if (!match) return <span className={className}>{value}</span>;

  const prefix = match[1];
  const num = parseInt(match[2], 10);
  const suffix = match[3];

  const [ref, animated] = useCountUp(num);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}{animated}{suffix}
    </span>
  );
}
