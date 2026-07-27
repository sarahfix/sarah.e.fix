"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Accenture",
    role: "Incoming Summer Intern",
    dates: "Summer 2026",
    description:
      "Joining to work on technology that transforms how businesses operate at scale, with a focus on learning from real-world systems and clients.",
  },
  {
    company: "Procure Analytics",
    role: "Software Engineer Intern — CTO Office",
    dates: "May 2025 – August 2025",
    description:
      "Developed LLM-powered and ML systems for product comparison, specification extraction, and packaging classification, improving benchmarking efficiency and data quality.",
  },
  {
    company: "Procure Analytics",
    role: "Software Engineer Intern — COO Office",
    dates: "June 2024 – August 2024",
    description:
      "Built a Flask-based prototype to simulate Salesforce data synchronization and visualize integration flows, accelerating UI design for the integration team.",
  },
  {
    company: "Leadership & Community",
    role: "Mentor & Community Member",
    dates: "2024 – Present",
    description:
      "Excel Mentorship Program mentor for students with I/DD, and member of the Women in STEM Living Learning Community at Georgia Tech.",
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
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50"
          >
            Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            A quick timeline of work, learning, and the teams that have shaped
            how I build.
          </p>
        </div>
        <ol className="relative border-l border-slate-200 dark:border-slate-800 ml-1 pl-6 space-y-8">
          {experiences.map((exp) => (
            <li key={exp.role + exp.company} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4 }}
                className="space-y-1"
              >
                <span className="absolute -left-7 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-sky-400 bg-background-light dark:bg-background" />
                <p className="text-xs uppercase tracking-[0.18em] text-sky-500">
                  {exp.dates}
                </p>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-50">
                    {exp.role}
                  </h3>
                  <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    • {exp.company}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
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

