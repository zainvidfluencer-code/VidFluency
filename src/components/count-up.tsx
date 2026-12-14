"use client";

import { useEffect, useRef, useState } from "react";

type Props = { value: number; suffix: string; label: string };

export function CountUp({ value, suffix, label }: Props) {
  const [current, setCurrent] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasAnimated(true);

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          observer.disconnect();
          return;
        }

        setCurrent(0);
        const duration = 900;
        const start = performance.now();
        const frame = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) ** 4;
          setCurrent(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(frame);
        };

        requestAnimationFrame(frame);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated, value]);

  const display = value === 6 ? String(current) : new Intl.NumberFormat("en-US").format(current);

  return (
    <div className="stat-item" ref={ref}>
      <p className="stat-value" aria-label={`${new Intl.NumberFormat("en-US").format(value)}${suffix}`}>
        <span aria-hidden="true">{display}{suffix}</span>
      </p>
      <p className="stat-label">{label}</p>
    </div>
  );
}
