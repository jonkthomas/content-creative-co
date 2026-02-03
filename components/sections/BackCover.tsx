"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Mail, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export function BackCover() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useGSAP(() => {
    // Section entrance
    gsap.from(".backcover-content", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 60,
      duration: 1,
      ease: "power3.out",
    });
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, name: "", company: "" }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 overflow-hidden bg-stone-50"
    >
      {/* Paper texture */}
      <div className="absolute inset-0 paper-texture opacity-50" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-secondary-200/30 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="backcover-content max-w-2xl mx-auto text-center">
          {/* Magazine back cover style */}
          <div className="mb-12">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-stone-400 block mb-4">
              Letter to the Editor
            </span>
            <div className="h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent mb-8" />
          </div>

          {/* Main CTA headline */}
          <h2 className="editorial-headline text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-6">
            Ready to Start Your{" "}
            <span className="gradient-text-purple">Story?</span>
          </h2>

          <p className="text-lg text-stone-600 mb-12 max-w-lg mx-auto">
            Drop us a line. We&apos;d love to hear about your content goals and
            explore how we can help bring your vision to life.
          </p>

          {/* Email form - styled as submission form */}
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="max-w-md mx-auto"
              >
                <div className="relative mb-6">
                  <label
                    htmlFor="email"
                    className="block text-left font-mono text-xs tracking-wider uppercase text-stone-500 mb-2"
                  >
                    Your Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white border-2 border-stone-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all text-stone-900 placeholder:text-stone-400"
                    />
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full text-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Let&apos;s Talk
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </motion.div>

                <p className="mt-4 text-sm text-stone-500">
                  We&apos;ll respond within 24 hours. No spam, ever.
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-8"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/30">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-3">
                  Message Received
                </h3>
                <p className="text-stone-600">
                  Thank you for reaching out. We&apos;ll be in touch within 24
                  hours.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Decorative flourish */}
          <div className="mt-16 flex justify-center">
            <svg
              className="w-32 h-8 text-stone-300"
              viewBox="0 0 100 20"
              fill="none"
            >
              <path
                d="M0 10 L40 10 M60 10 L100 10"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle cx="50" cy="10" r="4" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
