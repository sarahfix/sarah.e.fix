"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Languages",
    items: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Technologies",
    items: [
      "FastAPI",
      "Flask",
      "Node.js",
      "Docker",
      "Azure ML",
      "Oracle AMS",
      "Selenium",
      "JavaFX",
    ],
  },
  {
    title: "Machine Learning & AI",
    items: [
      "PyTorch",
      "scikit-learn",
      "LangChain",
      "Hugging Face Transformers",
      "RAG",
      "Claude Code",
      "Pydantic",
      "Ollama",
    ],
  },
  {
    title: "Concepts & Practices",
    items: [
      "Algorithms",
      "Data Structures",
      "Systems",
      "Parallel Processing",
      "NLP",
      "Agentic AI",
      "Agile/Scrum",
      "Unit Testing",
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-container py-12 sm:py-16 md:py-20"
    >
      <div className="space-y-8">
        <div className="space-y-3 max-w-3xl">
          <div className="divider" />
          <h2
            id="skills-title"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"
          >
            Skills at a Glance
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            A snapshot of the tools and concepts I reach for most often.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((cat) => (
            <motion.section
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-neutral-200/70 dark:border-neutral-800/80 bg-white/80 dark:bg-neutral-900/80 p-5 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-3">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </section>
  );
}

