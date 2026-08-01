"use client";

import { motion } from "framer-motion";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const heroVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="section-container flex flex-col md:flex-row items-center gap-10 pt-28 md:pt-32 pb-20 md:pb-28"
    >
      <motion.div
        className="flex-1 space-y-6"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, ease: "easeOut" }}
        variants={heroVariants}
      >
        <p className="text-sm uppercase tracking-[0.2em] text-sage-500/90">
          Cover Letter
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
          Hi, I&apos;m <span className="text-sage-500">Sarah Fix</span>.
        </h1>
        <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 max-w-xl">
          Computer Science student at Georgia Tech and Tech Architecture Analyst
          Intern at Accenture, focused on turning machine learning and systems
          thinking into tools that solve real-world problems.
        </p>
        <p className="text-base text-neutral-500 dark:text-neutral-400 max-w-xl">
          I build systems that turn complex ideas into practical tools.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-full bg-sage-600 px-5 py-2.5 text-sm font-medium text-white shadow-soft-lg hover:bg-sage-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background"
          >
            View Projects
          </a>
          <a
            href={`${basePath}/Sarah-Fix-Resume.pdf`}
            className="inline-flex items-center justify-center rounded-full border border-neutral-300/80 dark:border-neutral-700/80 bg-white/80 dark:bg-neutral-900/80 px-5 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-100 hover:border-sage-400 hover:text-sage-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background"
          >
            Download Resume
          </a>
          <a
            href="https://github.com/sarahfix"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300/80 dark:border-neutral-700/80 px-4 py-2 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:border-sage-400 hover:text-sage-500 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/sarah-fix-1431b12b7"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300/80 dark:border-neutral-700/80 px-4 py-2 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:border-sage-400 hover:text-sage-500 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>
      <motion.div
        className="flex-1 flex justify-center md:justify-end"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
      >
        <div className="relative h-52 w-52 sm:h-64 sm:w-64 md:h-72 md:w-72">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-sage-400 via-sage-500 to-charcoal-muted opacity-70 blur-2xl" />
          <div className="relative h-full w-full rounded-3xl bg-neutral-100 dark:bg-neutral-900 shadow-soft-lg border border-neutral-200/70 dark:border-neutral-800/80 overflow-hidden">
            <img
              src={`${basePath}/sarah-fix.jpg`}
              alt="Portrait of Sarah Fix"
              className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}


