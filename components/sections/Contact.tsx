"use client";

import { motion } from "framer-motion";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/sarahfix",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sarah-fix-1431b12b7",
  },
  {
    label: "Email",
    href: "mailto:sfix6@gatech.edu",
  },
  {
    label: "Resume (PDF)",
    href: `${basePath}/Sarah-Fix-Resume.pdf`,
  },
  {
    label: "Literature Review",
    href: `${basePath}/Machine-Learning-and-AI-in-Financial-Market-Prediction-and-Trading.pdf`,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-container py-12 sm:py-16 md:py-20"
    >
      <div className="max-w-3xl space-y-6">
        <div className="space-y-3">
          <div className="divider" />
          <h2
            id="contact-title"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"
          >
            Let&apos;s Connect
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            If you&apos;re building systems at the intersection of data,
            learning, and real-world operations, I&apos;d love to chat.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              whileHover={{ y: -2 }}
              className="inline-flex items-center rounded-full border border-neutral-300/80 dark:border-neutral-700/80 bg-white/80 dark:bg-neutral-900/80 px-4 py-2 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:border-sage-400 hover:text-sage-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background"
            >
              {link.label}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
