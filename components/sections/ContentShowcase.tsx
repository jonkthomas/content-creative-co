"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Clock, Eye, Share2, ArrowRight } from "lucide-react";
import { portfolioItems } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function ContentShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Section headline animation
    gsap.from(".showcase-headline", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

    // Horizontal scroll effect - scroll vertically, cards move horizontally
    if (scrollContainerRef.current && cardsContainerRef.current) {
      const cards = cardsContainerRef.current;
      const scrollWidth = cards.scrollWidth - window.innerWidth;

      gsap.to(cards, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: scrollContainerRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });
    }

    // Cards scale on approach
    gsap.utils.toArray(".portfolio-card").forEach((card) => {
      gsap.from(card as Element, {
        scrollTrigger: {
          trigger: card as Element,
          start: "left 80%",
          end: "left 20%",
          scrub: true,
          containerAnimation: gsap.getById("horizontalScroll"),
        },
        scale: 0.9,
        opacity: 0.5,
      });
    });
  });

  // Drag to scroll functionality
  useEffect(() => {
    const container = cardsContainerRef.current;
    if (!container) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;

    const handleMouseDown = (e: MouseEvent) => {
      isDown = true;
      container.style.cursor = "grabbing";
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      container.style.cursor = "grab";
    };

    const handleMouseUp = () => {
      isDown = false;
      container.style.cursor = "grab";
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 2;
      container.scrollLeft = scrollLeft - walk;
    };

    container.addEventListener("mousedown", handleMouseDown);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("mouseup", handleMouseUp);
    container.addEventListener("mousemove", handleMouseMove);

    return () => {
      container.removeEventListener("mousedown", handleMouseDown);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("mouseup", handleMouseUp);
      container.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const industryColors: Record<
    string,
    { bg: string; text: string; gradient: string }
  > = {
    Tech: {
      bg: "bg-blue-50",
      text: "text-blue-700",
      gradient: "from-blue-500 to-cyan-500",
    },
    Marketing: {
      bg: "bg-purple-50",
      text: "text-purple-700",
      gradient: "from-purple-500 to-pink-500",
    },
    Lifestyle: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      gradient: "from-emerald-500 to-teal-500",
    },
  };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative bg-stone-100 overflow-hidden"
    >
      {/* Section header */}
      <div className="container mx-auto px-4 py-20">
        <div className="showcase-headline max-w-2xl">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-stone-400 block mb-4">
            The Gallery
          </span>
          <h2 className="editorial-headline text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-4">
            Stories We&apos;ve <span className="gradient-text-coral">Told</span>
          </h2>
          <p className="text-lg text-stone-600">
            Drag to explore our portfolio of high-performing content across
            industries.
          </p>
        </div>
      </div>

      {/* Horizontal scrolling gallery */}
      <div
        ref={scrollContainerRef}
        className="relative h-[80vh] overflow-hidden"
      >
        <div
          ref={cardsContainerRef}
          className="absolute top-0 left-0 flex items-center gap-8 px-8 h-full cursor-grab"
          style={{ width: "max-content" }}
        >
          {portfolioItems.map((item, index) => {
            const colors = industryColors[item.industry];
            return (
              <motion.article
                key={index}
                className="portfolio-card relative w-[400px] h-[500px] flex-shrink-0 rounded-3xl glass-paper shadow-xl overflow-hidden group"
                whileHover={{ scale: 1.02, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Gradient top border */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.gradient}`}
                />

                <div className="p-8 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}
                    >
                      {item.industry}
                    </span>
                    <div className="flex items-center gap-1 text-stone-400 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{item.readTime}</span>
                    </div>
                  </div>

                  {/* Headline */}
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mb-4 leading-tight group-hover:text-primary-700 transition-colors">
                    {item.headline}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-stone-600 leading-relaxed flex-grow">
                    {item.excerpt}
                  </p>

                  {/* Metrics */}
                  <div className="mt-6 pt-6 border-t border-stone-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1.5 text-stone-500 text-sm">
                          <Eye className="w-4 h-4" />
                          <span>{item.metrics.views} views</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-stone-500 text-sm">
                          <Share2 className="w-4 h-4" />
                          <span>{item.metrics.shares}</span>
                        </div>
                      </div>
                      <span className="text-emerald-600 text-sm font-medium">
                        {item.metrics.engagement} engagement
                      </span>
                    </div>
                  </div>

                  {/* Hover arrow */}
                  <motion.div
                    className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.1 }}
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </motion.div>
                </div>
              </motion.article>
            );
          })}

          {/* End card - CTA */}
          <motion.div
            className="w-[350px] h-[500px] flex-shrink-0 rounded-3xl bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center p-8 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <div>
              <h3 className="font-serif text-3xl font-bold text-white mb-4">
                Your Story Could Be Next
              </h3>
              <p className="text-white/80 mb-8">
                Let&apos;s create content that drives results for your brand.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-700 rounded-full font-semibold hover:bg-stone-100 transition-colors"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="container mx-auto px-4 py-8">
        <p className="font-mono text-xs text-stone-400 text-center">
          Scroll or drag to explore
          <span className="inline-block ml-2 animate-pulse">→</span>
        </p>
      </div>
    </section>
  );
}
