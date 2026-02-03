"use client";

import { motion } from "framer-motion";
import { Heart, Feather } from "lucide-react";
import { siteConfig, footerLinks } from "@/lib/content";

export function MagazineFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 bg-stone-950 overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Magazine masthead style header */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Feather className="w-6 h-6 text-white" />
            </div>
            <span className="font-serif text-3xl font-bold text-white">
              {siteConfig.name}
            </span>
          </motion.div>
          <p className="font-serif text-lg text-stone-400 italic">
            {siteConfig.tagline}
          </p>
        </div>

        {/* Links grid - magazine colophon style */}
        <div className="grid md:grid-cols-4 gap-12 mb-16 max-w-4xl mx-auto">
          {/* Contact */}
          <div className="text-center md:text-left">
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-stone-500 mb-4">
              Contact
            </h4>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-stone-300 hover:text-white transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>

          {/* Services */}
          <div className="text-center md:text-left">
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-stone-500 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="text-center md:text-left">
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-stone-500 mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="text-center md:text-left">
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-stone-500 mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-stone-800 to-transparent mb-8" />

        {/* Bottom - Magazine issue style */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="font-mono text-xs tracking-wider text-stone-600">
            VOL. {currentYear} / ISSUE 01
          </p>

          <p className="text-stone-500 text-sm flex items-center gap-1">
            Crafted with{" "}
            <Heart className="w-4 h-4 text-accent-500 fill-accent-500 inline" />{" "}
            for storytellers everywhere
          </p>

          <p className="font-mono text-xs tracking-wider text-stone-600">
            &copy; {currentYear} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
