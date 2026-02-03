"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextMorph } from "@/components/ui/TextMorph";
import { heroContent, contentPreviews } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function EditorialHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentCardsRef = useRef<HTMLDivElement>(null);

  // Mouse parallax for content cards
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!contentCardsRef.current) return;
      const xPos = (e.clientX / window.innerWidth - 0.5) * 20;
      const yPos = (e.clientY / window.innerHeight - 0.5) * 20;

      gsap.to(".preview-card", {
        x: (i) => xPos * (0.5 + i * 0.3),
        y: (i) => yPos * (0.5 + i * 0.3),
        duration: 1.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Entrance animations
    tl.from(".hero-primer", {
      opacity: 0,
      y: 20,
      duration: 0.6,
    })
      .from(
        ".hero-headline",
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
        },
        "-=0.3",
      )
      .from(
        ".hero-subhead",
        {
          opacity: 0,
          y: 30,
          duration: 0.7,
        },
        "-=0.4",
      )
      .from(
        ".hero-cta",
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.1,
        },
        "-=0.3",
      )
      .from(
        ".preview-card",
        {
          opacity: 0,
          x: 100,
          y: 50,
          scale: 0.9,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.4)",
        },
        "-=0.5",
      );

    // Floating animation for cards
    gsap.to(".preview-card-1", {
      y: -15,
      rotation: 1,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".preview-card-2", {
      y: -20,
      rotation: -1,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.5,
    });

    gsap.to(".preview-card-3", {
      y: -12,
      rotation: 0.5,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1,
    });

    // Parallax on scroll
    gsap.to(".preview-card", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
      y: -100,
      opacity: 0.5,
    });
  });

  const industryColors: Record<string, string> = {
    Tech: "bg-blue-100 text-blue-700",
    Marketing: "bg-purple-100 text-purple-700",
    Lifestyle: "bg-emerald-100 text-emerald-700",
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden paper-texture"
    >
      {/* Subtle ink/paper background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-stone-100/50 to-primary-50/30" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary-200/20 rounded-full blur-3xl" />

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-32">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-8 items-center">
          {/* Left side - Editorial headline */}
          <div className="max-w-2xl">
            {/* Primer */}
            <p className="hero-primer font-mono text-xs tracking-[0.2em] uppercase text-stone-500 mb-6">
              {heroContent.primer}
            </p>

            {/* Main headline - Editorial style with stacked words */}
            <h1 className="hero-headline editorial-headline text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-stone-900 mb-8">
              <span className="block">{heroContent.headlineStatic}</span>
              <span className="block">
                <TextMorph
                  words={heroContent.headlineMorphWords}
                  interval={3000}
                  initialDelay={800}
                  className="gradient-text-purple"
                />
              </span>
              <span className="block text-stone-700">
                {heroContent.headlineEnd}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="hero-subhead text-lg md:text-xl text-stone-600 leading-relaxed mb-10 max-w-xl">
              {heroContent.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#contact"
                className="hero-cta"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button size="lg" className="text-lg">
                  {heroContent.primaryCTA}
                  <ArrowRight className="w-5 h-5 ml-1" />
                </Button>
              </motion.a>

              <motion.a
                href="#portfolio"
                className="hero-cta"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button variant="outline" size="lg" className="text-lg">
                  {heroContent.secondaryCTA}
                </Button>
              </motion.a>
            </div>
          </div>

          {/* Right side - Floating content preview cards */}
          <div
            ref={contentCardsRef}
            className="relative h-[500px] lg:h-[600px] hidden md:block"
          >
            {contentPreviews.map((preview, index) => (
              <motion.div
                key={index}
                className={`preview-card preview-card-${index + 1} absolute glass-paper rounded-2xl p-5 shadow-xl cursor-pointer transition-shadow duration-300 hover:shadow-2xl`}
                style={{
                  width:
                    index === 0 ? "320px" : index === 1 ? "280px" : "260px",
                  top: index === 0 ? "0%" : index === 1 ? "35%" : "65%",
                  right: index === 0 ? "5%" : index === 1 ? "20%" : "0%",
                  zIndex: 3 - index,
                }}
                whileHover={{ scale: 1.03, zIndex: 10 }}
              >
                {/* Industry tag */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${industryColors[preview.industry]}`}
                  >
                    {preview.industry}
                  </span>
                  <div className="flex items-center gap-1 text-stone-400 text-xs">
                    <Clock className="w-3 h-3" />
                    <span>{preview.readTime}</span>
                  </div>
                </div>

                {/* Headline */}
                <h3 className="font-serif text-lg font-bold text-stone-900 mb-2 leading-tight">
                  {preview.headline}
                </h3>

                {/* Excerpt preview */}
                <p className="text-stone-500 text-sm leading-relaxed line-clamp-2 mb-3">
                  {preview.excerpt}
                </p>

                {/* Engagement metric */}
                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{preview.engagement}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs tracking-wider text-stone-400 uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-stone-300 to-transparent" />
      </motion.div>
    </section>
  );
}
