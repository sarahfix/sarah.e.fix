"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Accenture",
    role: "Tech Architecture Analyst Intern",
    dates: "June 2026 – Present",
    description:
      "Building an Agentic AI solution for Oracle AMS processes for a hotel client—automating organization and analysis of environment, patch, refresh, and regression-testing data. Completed an AI-powered Oracle Retail and Finance test automation proof of concept with Python, Selenium, and Claude Code.",
  },
  {
    company: "Procure Analytics",
    role: "Software Engineering Intern",
    dates: "May 2025 – August 2025",
    description:
      "Built an Ollama LLM solution with LangChain and Pydantic to automate scoring of 300+ cross-SKU product comparisons (25% efficiency gain), fine-tuned GPT-Neo to extract product specs at 93% accuracy, and shipped an NLP multi-output packaging classifier at 98% precision/recall.",
  },
  {
    company: "Procure Analytics",
    role: "Software Intern",
    dates: "June 2024 – August 2024",
    description:
      "Developed a Flask-based prototype to simulate Salesforce data synchronization and visualize integration flows, accelerating UI design for the integration team.",
  },
  {
    company: "Georgia Tech",
    role: "Excel Mentorship Program Mentor",
    dates: "August 2024 – Present",
    description:
      "Mentor for students with intellectual and developmental disabilities (I/DD), fostering academic and social inclusion through one-on-one support and advocacy. Also active in the Women in STEM Living Learning Community.",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-container py-12 sm:py-16 md:py-20"
    >
      <div className="space-y-8">
        <div className="space-y-3 max-w-3xl">
          <div className="divider" />
          <h2
            id="experience-title"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"
          >
            Experience
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            A quick timeline of work, learning, and the teams that have shaped
            how I build.
          </p>
        </div>
        <ol className="relative border-l border-neutral-200 dark:border-neutral-800 ml-1 pl-6 space-y-8">
          {experiences.map((exp) => (
            <li key={exp.role + exp.company} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4 }}
                className="space-y-1"
              >
                <span className="absolute -left-7 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-sage-400 bg-background-light dark:bg-background" />
                <p className="text-xs uppercase tracking-[0.18em] text-sage-500">
                  {exp.dates}
                </p>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-50">
                    {exp.role}
                  </h3>
                  <span className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                    • {exp.company}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                  {exp.description}
                </p>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
