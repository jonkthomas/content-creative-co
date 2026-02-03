"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { magazineSections } from "@/lib/content";

export function MagazineNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show nav after scrolling past hero
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    // Track active section
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -70% 0px",
      threshold: 0,
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    magazineSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
        >
          <div className="flex flex-col items-end gap-3">
            {magazineSections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="group flex items-center gap-3 outline-none"
                  aria-label={`Go to ${section.label}`}
                >
                  {/* Label - shows on hover or when active */}
                  <span
                    className={`page-number transition-all duration-300 ${
                      isActive
                        ? "opacity-100 text-primary-600"
                        : "opacity-0 group-hover:opacity-100 text-stone-500"
                    }`}
                  >
                    {section.label}
                  </span>

                  {/* Page number indicator */}
                  <div className="relative">
                    {/* Active indicator ring */}
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-primary-500 ${
                        isActive ? "opacity-20" : "opacity-0"
                      }`}
                      animate={{
                        scale: isActive ? 1.5 : 1,
                        opacity: isActive ? 0.2 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Number circle */}
                    <div
                      className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-primary-600 text-white"
                          : "bg-stone-100 text-stone-400 group-hover:bg-stone-200 group-hover:text-stone-600"
                      }`}
                    >
                      <span className="font-mono text-xs font-bold">
                        {section.pageNum}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Current page indicator at bottom */}
          <div className="mt-6 text-right">
            <div className="font-mono text-xs text-stone-400 tracking-wider">
              PAGE
            </div>
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-2xl font-bold text-primary-600"
            >
              {magazineSections.find((s) => s.id === activeSection)?.pageNum ||
                "01"}
            </motion.div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
