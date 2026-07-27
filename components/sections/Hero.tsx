"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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
        <p className="text-sm uppercase tracking-[0.2em] text-sky-500/90">
          Cover Letter
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Hi, I&apos;m <span className="text-sky-500">Sarah Fix</span>.
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-xl">
          Computer Science student at Georgia Tech focused on turning machine learning and
          systems thinking into tools that solve real-world problems in accessibility and education.
        </p>
        <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl">
          I build systems that turn complex ideas into practical tools.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-medium text-white shadow-soft-lg hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background"
          >
            View Projects
          </a>
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Sarah-Fix-Resume.pdf`}
            className="inline-flex items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-sky-400 hover:text-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background"
          >
            Download Resume
          </a>
          <a
            href="https://github.com/sarahfix"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700/80 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-500 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/sarah-fix-1431b12b7"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-slate-300/80 dark:border-slate-700/80 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-500 transition-colors"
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
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-sky-400 via-indigo-500 to-fuchsia-500 opacity-70 blur-2xl" />
          <div className="relative h-full w-full rounded-3xl bg-slate-100 dark:bg-slate-900 shadow-soft-lg border border-slate-200/70 dark:border-slate-800/80 overflow-hidden">
            <Image
              src="/sarah-fix.jpg"
              alt="Portrait of Sarah Fix"
              fill
              priority
              sizes="(max-width: 768px) 16rem, 18rem"
              className="object-cover object-[center_20%]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}


