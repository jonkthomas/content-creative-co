"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";

interface HighlightedQuoteProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  quoteClassName?: string;
  highlightColor?: "coral" | "purple" | "pink";
}

export function HighlightedQuote({
  text,
  highlightWords = [],
  className = "",
  quoteClassName = "",
  highlightColor = "coral",
}: HighlightedQuoteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHighlighted, setIsHighlighted] = useState(false);

  useEffect(() => {
    if (isInView) {
      // Delay the highlight animation slightly for dramatic effect
      const timer = setTimeout(() => {
        setIsHighlighted(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const colorMap = {
    coral: "from-secondary-400/30 to-secondary-300/20",
    purple: "from-primary-400/30 to-primary-300/20",
    pink: "from-accent-400/30 to-accent-300/20",
  };

  // Split text and wrap highlight words with animated spans
  const renderHighlightedText = () => {
    if (highlightWords.length === 0) {
      return text;
    }

    // Create a regex pattern that matches any of the highlight words
    const pattern = new RegExp(`(${highlightWords.join("|")})`, "gi");
    const parts = text.split(pattern);

    return parts.map((part, index) => {
      const isHighlightWord = highlightWords.some(
        (word) => word.toLowerCase() === part.toLowerCase(),
      );

      if (isHighlightWord) {
        return (
          <span key={index} className="relative inline-block">
            <span className="relative z-10">{part}</span>
            <span
              className={`absolute bottom-0 left-0 h-[35%] bg-gradient-to-r ${colorMap[highlightColor]} transition-all duration-700 ease-out ${
                isHighlighted ? "w-full" : "w-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            />
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div ref={ref} className={className}>
      <blockquote className={`pull-quote ${quoteClassName}`}>
        {renderHighlightedText()}
      </blockquote>
    </div>
  );
}

// Simpler version for inline highlighted text
interface HighlightTextProps {
  children: React.ReactNode;
  className?: string;
  color?: "coral" | "purple" | "pink";
  delay?: number;
}

export function HighlightText({
  children,
  className = "",
  color = "coral",
  delay = 0,
}: HighlightTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isHighlighted, setIsHighlighted] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setIsHighlighted(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isInView, delay]);

  const colorMap = {
    coral: "from-secondary-400/40 to-secondary-300/30",
    purple: "from-primary-400/40 to-primary-300/30",
    pink: "from-accent-400/40 to-accent-300/30",
  };

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <span
        className={`absolute bottom-0 left-0 h-[40%] bg-gradient-to-r ${colorMap[color]} transition-all duration-700 ease-out ${
          isHighlighted ? "w-full" : "w-0"
        }`}
      />
    </span>
  );
}
