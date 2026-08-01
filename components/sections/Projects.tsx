"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Personal Generative AI Chatbot",
    description:
      "SAGE (Sarah's AI Generative Environment) is a local-first, modular chat assistant built in Python on top of a self-hosted Ollama model. It provides both a web-based interface and a CLI, with a focus on clear architecture, extensibility, and personal experimentation.",
    technologies: ["Python", "Ollama", "Cursor", "LLMs"],
    github: "https://github.com/sarahfix/PersonalChatBot.git",
    demo: null,
  },
  {
    title: "ASL Learning Games VIP (Popsign.AI)",
    description:
      "Vertically Integrated Project (Aug 2025 – May 2026) on AI-driven ASL learning tools. Analyzed inter-rater reliability across 53,393 fingerspelling videos from 52 evaluators using Cohen's kappa, and benchmarked five pose estimation frameworks to improve fingertip localization for sign language recognition.",
    technologies: [
      "Computer Vision",
      "scikit-learn",
      "YOLOv8-Pose",
      "MediaPipe",
      "Education Tech",
    ],
    demo: "https://www.popsign.org/",
    demoLabel: "Visit project website",
  },
  {
    title: "X2 Consulting Company Website",
    description:
      "A client-facing site for X2 Consulting that forms the digital foundation for customer acquisition and visibility.",
    technologies: ["FastAPI", "Node.js", "Docker", "Web Design"],
    demo: "https://x2.crasdmek.com",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-container py-12 sm:py-16 md:py-20"
    >
      <div className="flex flex-col gap-8">
        <div className="space-y-3 max-w-3xl">
          <div className="divider" />
          <h2
            id="projects-title"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"
          >
            Selected Projects
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
            A few systems and experiments that reflect how I think about data,
            learning, and product.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative flex flex-col rounded-2xl border border-neutral-200/70 dark:border-neutral-800/80 bg-white/80 dark:bg-neutral-900/80 p-5 shadow-sm hover:shadow-soft-lg"
            >
              <div className="flex-1 space-y-3">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-200"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex gap-3 text-xs sm:text-sm">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-neutral-300/80 dark:border-neutral-700/80 px-3 py-1.5 text-neutral-700 dark:text-neutral-200 hover:border-sage-400 hover:text-sage-500 transition-colors"
                  >
                    <span>GitHub</span>
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-sage-600 px-3.5 py-1.5 text-white hover:bg-sage-500 transition-colors"
                  >
                    <span>{project.demoLabel ?? "Live demo"}</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

