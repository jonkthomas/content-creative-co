"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { mastheadContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Masthead() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Section entrance with subtle page-turn effect
    gsap.from(".masthead-content", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      rotationY: -5,
      transformOrigin: "left center",
      duration: 1,
      ease: "power3.out",
    });

    // Drop cap animation
    gsap.from(".drop-cap-letter", {
      scrollTrigger: {
        trigger: ".drop-cap-letter",
        start: "top 85%",
      },
      opacity: 0,
      scale: 1.5,
      duration: 0.8,
      ease: "back.out(1.4)",
    });

    // Stats counter animation
    gsap.from(".masthead-stat", {
      scrollTrigger: {
        trigger: ".masthead-stats",
        start: "top 85%",
      },
      opacity: 0,
      y: 20,
      stagger: 0.15,
      duration: 0.6,
      ease: "power2.out",
    });

    // Decorative line drawing
    gsap.from(".masthead-line", {
      scrollTrigger: {
        trigger: ".masthead-line",
        start: "top 90%",
      },
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.2,
      ease: "power2.out",
    });
  });

  // Split manifesto into paragraphs
  const paragraphs = mastheadContent.manifesto.split("\n\n");

  return (
    <section
      ref={sectionRef}
      id="masthead"
      className="relative py-32 overflow-hidden bg-stone-50"
    >
      {/* Subtle texture */}
      <div className="absolute inset-0 paper-texture opacity-50" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Narrow centered column - magazine colophon style */}
        <div className="masthead-content max-w-2xl mx-auto">
          {/* Section label */}
          <div className="text-center mb-12">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-stone-400">
              The Masthead
            </span>
            <div className="masthead-line mt-4 h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent" />
          </div>

          {/* Manifesto with drop cap */}
          <div className="prose prose-lg prose-stone">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-stone-700 leading-[1.8] mb-8 ${
                  index === 0 ? "drop-cap" : ""
                }`}
              >
                {index === 0 && (
                  <span className="drop-cap-letter float-left font-serif text-7xl lg:text-8xl font-bold leading-[0.8] mr-3 mt-1 text-primary-600">
                    {mastheadContent.dropCapLetter}
                  </span>
                )}
                {index === 0 ? paragraph.slice(1) : paragraph}
              </p>
            ))}
          </div>

          {/* Stats inline - editorial style */}
          <div className="masthead-stats mt-16 pt-8 border-t border-stone-200">
            <div className="flex flex-wrap justify-center gap-12">
              {mastheadContent.stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="masthead-stat text-center"
                  whileHover={{ y: -5 }}
                >
                  <p className="font-serif text-4xl font-bold gradient-text-purple mb-1">
                    {stat.value}
                  </p>
                  <p className="font-mono text-xs tracking-wider uppercase text-stone-500">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Decorative flourish */}
          <div className="mt-16 flex justify-center">
            <svg
              className="w-24 h-8 text-stone-300"
              viewBox="0 0 100 30"
              fill="none"
            >
              <path
                d="M0 15 Q25 0 50 15 Q75 30 100 15"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
              <circle cx="50" cy="15" r="3" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
