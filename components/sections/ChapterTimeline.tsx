"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { processSteps } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function ChapterTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(() => {
    // Section headline animation
    gsap.from(".timeline-headline", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

    // Steps stagger animation
    gsap.from(".timeline-step", {
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 80%",
      },
      opacity: 0,
      y: 60,
      stagger: 0.2,
      duration: 0.8,
      ease: "power3.out",
    });

    // Ink line drawing animation
    gsap.from(".ink-timeline-line", {
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 70%",
      },
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.5,
      ease: "power2.out",
    });

    // Dot animations
    gsap.from(".timeline-dot", {
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 70%",
      },
      scale: 0,
      stagger: 0.3,
      duration: 0.5,
      ease: "back.out(2)",
      delay: 0.5,
    });
  });

  // Track scroll position to update active step
  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, 1 - rect.top / window.innerHeight),
      );
      const step = Math.floor(progress * processSteps.length);
      setActiveStep(Math.min(step, processSteps.length - 1));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-32 overflow-hidden bg-stone-900"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Decorative orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary-600/10 to-accent-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="timeline-headline text-center mb-20">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-stone-500 block mb-4">
            The Process
          </span>
          <h2 className="editorial-headline text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            How We Bring <span className="gradient-text">Stories to Life</span>
          </h2>
          <p className="text-lg text-stone-400 max-w-2xl mx-auto">
            A proven four-chapter process that transforms ideas into impactful
            content.
          </p>
        </div>

        {/* Timeline container */}
        <div
          ref={timelineRef}
          className="timeline-container relative max-w-5xl mx-auto"
        >
          {/* Horizontal ink line - desktop */}
          <div className="hidden lg:block absolute top-[4.5rem] left-0 right-0 h-0.5">
            <div className="ink-timeline-line h-full bg-gradient-to-r from-primary-500 via-accent-500 to-secondary-500" />
          </div>

          {/* Vertical ink line - mobile */}
          <div className="lg:hidden absolute top-0 bottom-0 left-8 w-0.5">
            <div className="ink-timeline-line h-full bg-gradient-to-b from-primary-500 via-accent-500 to-secondary-500 origin-top" />
          </div>

          {/* Timeline steps */}
          <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
            {processSteps.map((step, index) => {
              const isActive = index <= activeStep;
              return (
                <motion.div
                  key={index}
                  className="timeline-step relative lg:text-center"
                  whileHover={{ y: -10 }}
                >
                  {/* Step number / dot */}
                  <div className="timeline-dot relative z-10 flex lg:justify-center mb-6">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                        isActive
                          ? "bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/30"
                          : "bg-stone-800 border border-stone-700"
                      }`}
                    >
                      <span
                        className={`font-serif text-2xl font-bold ${
                          isActive ? "text-white" : "text-stone-500"
                        }`}
                      >
                        {step.chapter}
                      </span>
                    </div>
                  </div>

                  {/* Chapter label */}
                  <p className="font-mono text-xs tracking-wider uppercase text-stone-500 mb-2 lg:text-center">
                    Chapter {step.chapter}
                  </p>

                  {/* Title */}
                  <h3 className="font-serif text-2xl font-bold text-white mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-stone-400 leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Draft → Final animation */}
                  <div className="p-4 bg-stone-800/50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <motion.span
                        className="text-stone-500 text-sm line-through"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                      >
                        {step.draftText}
                      </motion.span>
                    </div>
                    <motion.span
                      className="text-secondary-400 text-sm font-medium"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3 }}
                    >
                      {step.finalText}
                    </motion.span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
