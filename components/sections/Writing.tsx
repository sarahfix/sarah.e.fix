"use client";

import { motion } from "framer-motion";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const litReviewHref = `${basePath}/Machine-Learning-and-AI-in-Financial-Market-Prediction-and-Trading.pdf`;

export function Writing() {
  return (
    <section
      id="writing"
      aria-labelledby="writing-title"
      className="section-container py-12 sm:py-16 md:py-20"
    >
      <div className="space-y-6 max-w-3xl">
        <div className="space-y-3">
          <div className="divider" />
          <h2
            id="writing-title"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Writing & Research
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            I&apos;m drawn to the intersection of machine learning, decision
            making, and real-world risk—especially in finance.
          </p>
        </div>
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/80 p-6 shadow-sm"
        >
          <div className="absolute inset-y-0 right-[-40%] w-1/2 bg-gradient-to-bl from-sky-300/30 to-indigo-500/40 opacity-60 blur-3xl pointer-events-none" />
          <div className="relative space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-sky-500">
              Literature Review · January 2026
            </p>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
              Machine Learning and Artificial Intelligence in Financial Market
              Prediction and Trading
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              A survey of classical ML, deep learning, and reinforcement learning
              approaches to market prediction and portfolio management—covering
              evaluation pitfalls, economic realism, alternative data, and
              emerging LLM and multi-modal methods.
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Themes include market microstructure signals, regime-aware
              modeling, execution constraints, interpretability, and open
              research gaps between academic performance and practical
              deployment.
            </p>
            <div className="pt-3">
              <a
                href={litReviewHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-slate-50 px-4 py-2 text-xs sm:text-sm font-medium hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background"
              >
                Read paper
              </a>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
