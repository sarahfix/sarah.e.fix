"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-container py-12 sm:py-16 md:py-20"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-3xl space-y-6"
      >
        <div className="space-y-3">
          <div className="divider" />
          <h2
            id="about-title"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"
          >
            A purpose-driven technologist in training.
          </h2>
        </div>
        <p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          I&apos;m a third year Computer Science student at Georgia Tech, where I focus on
          building reliable systems and exploring how computing can
          support real people and real decisions.
        </p>
        <p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          My curiosity is anchored in questions like:{" "}
          <span className="italic">
            how do we turn noisy, messy data into useful signals?
          </span>{" "}
          and{" "}
          <span className="italic">
            how do we design tools that feel intuitive to the people who use
            them?
          </span>{" "}
          The combination of algorithms, systems, and user empathy drives most
          of the projects I choose.
        </p>
        <p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          Recently, I&apos;ve built Agentic AI and test-automation systems at
          Accenture, LLM and NLP pipelines at Procure Analytics, and computer
          vision evaluation tools for ASL learning. Whether it&apos;s
          automating enterprise workflows or improving dataset quality for
          accessibility tech, I like work that makes teams faster, more
          confident, and more informed.
        </p>
        <p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          Long term, I&apos;m excited about building impactful technology
          and thoughtful systems that quietly amplify what people
          are capable of.
        </p>
        <figure className="mt-4 border-l-2 border-sage-400/70 pl-4 text-sm sm:text-base text-neutral-500 dark:text-neutral-300 italic">
          <blockquote>
            &quot;I&apos;m most energized when I can take a vague, complex
            problem and create a clear, practical solution that helps people learn better or make
            better decisions.&quot;
          </blockquote>
        </figure>
      </motion.div>
    </section>
  );
}

