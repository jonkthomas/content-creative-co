"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Clock, Eye, Share2, Bookmark } from "lucide-react";
import { TypewriterHover } from "./TypewriterText";

interface ContentCardProps {
  headline: string;
  industry: "Tech" | "Marketing" | "Lifestyle";
  readTime: string;
  excerpt: string;
  metrics?: {
    views?: string;
    shares?: string;
    engagement?: string;
  };
  className?: string;
}

const industryColors = {
  Tech: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    gradient: "from-blue-500 to-cyan-500",
  },
  Marketing: {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    gradient: "from-purple-500 to-pink-500",
  },
  Lifestyle: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    gradient: "from-emerald-500 to-teal-500",
  },
};

export function ContentCard({
  headline,
  industry,
  readTime,
  excerpt,
  metrics,
  className = "",
}: ContentCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const colors = industryColors[industry];

  // Magnetic lift effect
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.02;
    const deltaY = (e.clientY - centerY) * 0.02;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${-deltaY}deg) rotateY(${deltaX}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)";
    }
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`group relative p-6 rounded-2xl glass-paper shadow-lg transition-all duration-500 cursor-pointer ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsExpanded(!isExpanded)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Hover glow */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
      />

      {/* Industry tag */}
      <div className="flex items-center justify-between mb-4">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium border ${colors.bg} ${colors.text} ${colors.border}`}
        >
          {industry}
        </span>
        <div className="flex items-center gap-1 text-stone-400 text-sm">
          <Clock className="w-3.5 h-3.5" />
          <span>{readTime}</span>
        </div>
      </div>

      {/* Headline with typewriter on hover */}
      <h3 className="font-serif text-xl font-bold text-stone-900 mb-3 leading-tight">
        {isHovered ? (
          <TypewriterHover
            text={headline}
            speed={25}
            className="text-primary-700"
          />
        ) : (
          headline
        )}
      </h3>

      {/* Excerpt - unfolds on click/hover */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isExpanded ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-stone-600 text-sm leading-relaxed mb-4">{excerpt}</p>

        {/* Metrics */}
        {metrics && (
          <div className="flex items-center gap-4 pt-3 border-t border-stone-200">
            {metrics.views && (
              <div className="flex items-center gap-1.5 text-stone-500 text-xs">
                <Eye className="w-3.5 h-3.5" />
                <span>{metrics.views}</span>
              </div>
            )}
            {metrics.shares && (
              <div className="flex items-center gap-1.5 text-stone-500 text-xs">
                <Share2 className="w-3.5 h-3.5" />
                <span>{metrics.shares}</span>
              </div>
            )}
            {metrics.engagement && (
              <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
                <Bookmark className="w-3.5 h-3.5" />
                <span>{metrics.engagement} engagement</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Expand indicator */}
      <div className="flex items-center justify-between mt-3">
        <span className="text-xs text-stone-400">
          {isExpanded ? "Click to collapse" : "Click to read more"}
        </span>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center"
        >
          <svg
            className="w-3 h-3 text-stone-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div
        className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${colors.gradient} rounded-b-2xl transition-all duration-500 ${
          isHovered ? "w-full" : "w-0"
        }`}
      />
    </motion.div>
  );
}
