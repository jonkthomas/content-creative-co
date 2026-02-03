"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number; // ms per character
  delay?: number; // ms before starting
  onComplete?: () => void;
  showCursor?: boolean;
}

export function TypewriterText({
  text,
  className = "",
  speed = 50,
  delay = 0,
  onComplete,
  showCursor = true,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    const startTyping = () => {
      setIsTyping(true);
      let currentIndex = 0;

      const typeNextChar = () => {
        if (currentIndex < text.length) {
          // Add organic timing variation (40-60ms range with occasional pauses)
          const variation = Math.random() * 20 - 10; // -10 to +10
          const isPause = Math.random() < 0.1; // 10% chance of slight pause
          const charDelay = speed + variation + (isPause ? 80 : 0);

          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;

          setTimeout(typeNextChar, charDelay);
        } else {
          setIsTyping(false);
          setIsComplete(true);
          onComplete?.();
        }
      };

      setTimeout(typeNextChar, 0);
    };

    const timer = setTimeout(startTyping, delay);
    return () => clearTimeout(timer);
  }, [isInView, text, speed, delay, onComplete]);

  return (
    <span ref={ref} className={className}>
      {displayedText}
      {showCursor && !isComplete && (
        <span className="typewriter-cursor inline-block w-[3px] h-[1em] bg-current ml-0.5 align-middle" />
      )}
    </span>
  );
}

// Variant for hoverable elements that type on hover
interface TypewriterHoverProps {
  text: string;
  className?: string;
  speed?: number;
}

export function TypewriterHover({
  text,
  className = "",
  speed = 30,
}: TypewriterHoverProps) {
  const [displayedText, setDisplayedText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    setIsHovering(true);
    setDisplayedText("");
    let currentIndex = 0;

    const typeNextChar = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
        timeoutRef.current = setTimeout(typeNextChar, speed);
      }
    };

    typeNextChar();
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setDisplayedText(text);
  };

  return (
    <span
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {displayedText}
      {isHovering && displayedText.length < text.length && (
        <span className="typewriter-cursor inline-block w-[2px] h-[1em] bg-current ml-0.5 align-middle" />
      )}
    </span>
  );
}
