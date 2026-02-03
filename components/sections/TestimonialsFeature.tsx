"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  HighlightedQuote,
  HighlightText,
} from "@/components/ui/HighlightedQuote";
import { whaleTestimonials, schoolTestimonials } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function TestimonialsFeature() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Section entrance
    gsap.from(".testimonials-headline", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });

    // Whale testimonials - staggered entrance with page-turn feel
    gsap.from(".whale-quote", {
      scrollTrigger: {
        trigger: ".whale-quotes-container",
        start: "top 80%",
      },
      opacity: 0,
      y: 60,
      rotationY: -5,
      transformOrigin: "left center",
      stagger: 0.3,
      duration: 1,
      ease: "power3.out",
    });

    // School testimonials - subtle stagger
    gsap.from(".school-quote", {
      scrollTrigger: {
        trigger: ".school-quotes-container",
        start: "top 85%",
      },
      opacity: 0,
      y: 30,
      stagger: {
        amount: 0.8,
        grid: [4, 2],
        from: "start",
      },
      duration: 0.5,
      ease: "power2.out",
    });
  });

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-32 overflow-hidden bg-stone-50"
    >
      {/* Paper texture */}
      <div className="absolute inset-0 paper-texture opacity-50" />

      {/* Decorative quote marks */}
      <div className="absolute top-20 left-10 text-[20rem] font-serif text-stone-200 leading-none select-none opacity-50">
        &ldquo;
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <div className="testimonials-headline text-center mb-20">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-stone-400 block mb-4">
            The Reviews
          </span>
          <h2 className="editorial-headline text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-4">
            What Our <span className="gradient-text-purple">Partners</span> Say
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Real results from real clients who trusted us with their stories.
          </p>
        </div>

        {/* Whale testimonials - Magazine interview style */}
        <div className="whale-quotes-container space-y-16 mb-24">
          {whaleTestimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="whale-quote max-w-4xl mx-auto"
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {/* Editorial layout - alternating sides */}
              <div
                className={`grid lg:grid-cols-[2fr_1fr] gap-8 items-center ${
                  index % 2 === 1 ? "lg:grid-cols-[1fr_2fr]" : ""
                }`}
              >
                {/* Quote side */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <HighlightedQuote
                    text={testimonial.quote}
                    highlightWords={[testimonial.highlight]}
                    highlightColor="coral"
                    quoteClassName="text-2xl lg:text-3xl"
                  />
                </div>

                {/* Attribution side - styled as editor's note */}
                <div
                  className={`${
                    index % 2 === 1 ? "lg:order-1 lg:text-right" : ""
                  }`}
                >
                  <div
                    className={`p-6 bg-stone-100 rounded-2xl border-l-4 border-primary-500 ${
                      index % 2 === 1 ? "lg:border-l-0 lg:border-r-4" : ""
                    }`}
                  >
                    <p className="font-mono text-xs tracking-wider uppercase text-stone-400 mb-3">
                      Editor&apos;s Note
                    </p>
                    <p className="font-serif text-xl font-bold text-stone-900 mb-1">
                      {testimonial.author}
                    </p>
                    <p className="text-stone-600 text-sm">{testimonial.role}</p>
                    <p className="text-primary-600 font-medium text-sm">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative divider */}
              {index < whaleTestimonials.length - 1 && (
                <div className="mt-16 editorial-divider" />
              )}
            </motion.div>
          ))}
        </div>

        {/* School testimonials - Grid of smaller quotes */}
        <div className="school-quotes-container">
          <h3 className="font-mono text-xs tracking-[0.3em] uppercase text-stone-400 text-center mb-12">
            More Success Stories
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolTestimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="school-quote p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 group"
                whileHover={{ y: -5 }}
              >
                <p className="text-stone-700 text-sm leading-relaxed mb-4 italic">
                  &ldquo;
                  <HighlightText delay={index * 100} color="purple">
                    {testimonial.quote}
                  </HighlightText>
                  &rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-xs font-bold">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-stone-900 text-sm font-medium">
                      {testimonial.author}
                    </p>
                    <p className="text-stone-500 text-xs">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
