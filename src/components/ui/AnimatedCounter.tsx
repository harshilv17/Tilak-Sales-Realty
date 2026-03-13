"use client";

import { useEffect, useState, useRef } from 'react';
import { useInView, useSpring } from 'framer-motion';

export function AnimatedCounter({
  value,
  delay = 0,
  prefix = '',
  suffix = '',
}: {
  value: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const springValue = useSpring(0, {
    mass: 1,
    stiffness: 50,
    damping: 15,
  });
  
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [springValue]);

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        springValue.set(value);
      }, delay * 1000);
    }
  }, [isInView, springValue, value, delay]);

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}
