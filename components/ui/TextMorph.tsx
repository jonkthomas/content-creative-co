"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TextMorphProps {
  words: string[];
  className?: string;
  interval?: number; // ms between word changes
  initialDelay?: number;
}

export function TextMorph({
  words,
  className = "",
  interval = 3000,
  initialDelay = 1000,
}: TextMorphProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasMounted, setHasMounted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Mark component as mounted
  useEffect(() => {
    setHasMounted(true);

    // Start word cycling after initial delay
    const delayTimer = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
      }, interval);
    }, initialDelay);

    return () => {
      clearTimeout(delayTimer);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [words.length, interval, initialDelay]);

  // Show first word immediately without animation on SSR/initial load
  if (!hasMounted) {
    return (
      <span className="relative inline-block">
        <span className={`inline-block ${className}`}>{words[0]}</span>
      </span>
    );
  }

  return (
    <span className="relative inline-block">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{
            duration: 0.4,
            ease: [0.4, 0, 0.2, 1],
          }}
          className={`inline-block ${className}`}
        >
          {words[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
