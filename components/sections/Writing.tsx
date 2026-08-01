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
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"
          >
            Writing & Research
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            I&apos;m drawn to the intersection of machine learning, decision
            making, and real-world risk—especially in finance.
          </p>
        </div>
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative overflow-hidden rounded-2xl border border-neutral-200/70 dark:border-neutral-800/80 bg-neutral-50/80 dark:bg-neutral-900/80 p-6 shadow-sm"
        >
          <div className="absolute inset-y-0 right-[-40%] w-1/2 bg-gradient-to-bl from-sage-300/30 to-sage-600/35 opacity-60 blur-3xl pointer-events-none" />
          <div className="relative space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-sage-500">
              Literature Review · January 2026
            </p>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
              Machine Learning and Artificial Intelligence in Financial Market
              Prediction and Trading
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
              A survey of classical ML, deep learning, and reinforcement learning
              approaches to market prediction and portfolio management—covering
              evaluation pitfalls, economic realism, alternative data, and
              emerging LLM and multi-modal methods.
            </p>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              Themes include market microstructure signals, regime-aware
              modeling, execution constraints, interpretability, and open
              research gaps between academic performance and practical
              deployment.
            </p>
            <div className="pt-3">
              <a
                href={litReviewHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 text-neutral-50 px-4 py-2 text-xs sm:text-sm font-medium hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background"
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
