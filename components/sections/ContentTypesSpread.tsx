"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  FileText,
  Lightbulb,
  Search,
  BookOpen,
} from "lucide-react";
import { contentTypes } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  technical: FileText,
  thought: Lightbulb,
  seo: Search,
  brand: BookOpen,
};

export function ContentTypesSpread() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeType, setActiveType] = useState<string | null>("technical");

  useGSAP(() => {
    // Section entrance
    gsap.from(".spread-headline", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

    // Left side content types stagger
    gsap.from(".content-type-item", {
      scrollTrigger: {
        trigger: ".content-types-list",
        start: "top 80%",
      },
      opacity: 0,
      x: -40,
      stagger: 0.15,
      duration: 0.6,
      ease: "power2.out",
    });
  });

  const activeContent = contentTypes.find((t) => t.id === activeType);

  return (
    <section
      ref={sectionRef}
      id="content-types"
      className="relative py-32 overflow-hidden bg-stone-900"
    >
      {/* Background texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Decorative gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary-600/10 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="spread-headline text-center mb-20">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-stone-500 block mb-4">
            The Services
          </span>
          <h2 className="editorial-headline text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Content That <span className="gradient-text">Converts</span>
          </h2>
          <p className="text-lg text-stone-400 max-w-2xl mx-auto">
            Hover over each content type to see how we bring it to life.
          </p>
        </div>

        {/* Magazine spread layout - 2 page feeling */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-0">
          {/* Left page - Content types list */}
          <div className="content-types-list lg:pr-12 lg:border-r border-stone-800">
            <div className="space-y-2">
              {contentTypes.map((type) => {
                const Icon = iconMap[type.id];
                const isActive = activeType === type.id;
                return (
                  <motion.button
                    key={type.id}
                    className={`content-type-item w-full text-left p-6 rounded-2xl transition-all duration-300 group ${
                      isActive
                        ? "bg-white/10 border border-white/20"
                        : "hover:bg-white/5"
                    }`}
                    onMouseEnter={() => setActiveType(type.id)}
                    onClick={() => setActiveType(type.id)}
                    whileHover={{ x: 10 }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-gradient-to-br from-primary-500 to-accent-500"
                            : "bg-stone-800 group-hover:bg-stone-700"
                        }`}
                      >
                        <Icon
                          className={`w-6 h-6 ${
                            isActive ? "text-white" : "text-stone-400"
                          }`}
                        />
                      </div>
                      <div className="flex-grow">
                        <h3
                          className={`font-serif text-2xl font-bold mb-2 transition-colors ${
                            isActive ? "text-white" : "text-stone-300"
                          }`}
                        >
                          {type.title}
                        </h3>
                        <p className="text-stone-500 text-sm leading-relaxed">
                          {type.description}
                        </p>
                      </div>
                      <ArrowRight
                        className={`w-5 h-5 transition-all ${
                          isActive
                            ? "text-secondary-400 translate-x-0 opacity-100"
                            : "text-stone-600 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-50"
                        }`}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right page - Preview panel */}
          <div className="lg:pl-12 flex items-center">
            <AnimatePresence mode="wait">
              {activeContent && (
                <motion.div
                  key={activeContent.id}
                  initial={{ opacity: 0, x: 20, rotateY: -10 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -20, rotateY: 10 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="w-full"
                  style={{ perspective: "1000px" }}
                >
                  {/* Preview card - looks like an article */}
                  <div className="glass-paper rounded-3xl p-8 shadow-2xl">
                    {/* Article preview header */}
                    <div className="flex items-center gap-2 mb-6">
                      {activeContent.previewContent.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary-500/10 text-primary-400 text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Article headline */}
                    <h4 className="font-serif text-2xl lg:text-3xl font-bold text-stone-900 mb-4 leading-tight">
                      {activeContent.previewContent.headline}
                    </h4>

                    {/* Article excerpt */}
                    <p className="text-stone-600 leading-relaxed mb-6">
                      {activeContent.previewContent.excerpt}
                    </p>

                    {/* Fake article lines */}
                    <div className="space-y-3 mb-8">
                      <div className="h-3 bg-stone-200 rounded-full w-full" />
                      <div className="h-3 bg-stone-200 rounded-full w-11/12" />
                      <div className="h-3 bg-stone-200 rounded-full w-4/5" />
                      <div className="h-3 bg-stone-200 rounded-full w-full" />
                      <div className="h-3 bg-stone-200 rounded-full w-9/12" />
                    </div>

                    {/* CTA */}
                    <motion.a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      Get content like this
                      <ArrowRight className="w-4 h-4" />
                    </motion.a>
                  </div>

                  {/* Decorative shadow cards behind */}
                  <div className="absolute -z-10 top-4 left-4 right-4 bottom-4 bg-stone-200/50 rounded-3xl -rotate-2" />
                  <div className="absolute -z-20 top-8 left-8 right-8 bottom-8 bg-stone-300/30 rounded-3xl rotate-1" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
