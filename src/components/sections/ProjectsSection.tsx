"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ExternalLink, Github, Send } from "lucide-react";

interface Project {
  titleKey: string;
  descKey: string;
  techKey: string;
  liveUrl?: string;
  githubUrl?: string;
  frontendUrl?: string;
  backendUrl?: string;
  telegramUrl?: string;
  gradient: string;
  icon: string;
}

export default function ProjectsSection() {
  const t = useTranslations("projects");

  const projects: Project[] = [
    {
      titleKey: "shifoyoli_title",
      descKey: "shifoyoli_desc",
      techKey: "shifoyoli_tech",
      frontendUrl: "https://github.com/Asqaraliyev-Faxriddin/ShifoYoli_Frontend",
      backendUrl: "https://github.com/Asqaraliyev-Faxriddin/Shifo_Yoli_Backend",
      gradient: "from-blue-500 to-cyan-500",
      icon: "🏥",
    },
    {
      titleKey: "fixoo_title",
      descKey: "fixoo_desc",
      techKey: "fixoo_tech",
      liveUrl: "https://fixoo.uz",
      backendUrl: "https://github.com/Asqaraliyev-Faxriddin/Fixoo_Backend",
      gradient: "from-emerald-500 to-teal-500",
      icon: "🔧",
    },
    {
      titleKey: "lms_title",
      descKey: "lms_desc",
      techKey: "lms_tech",
      githubUrl: "https://github.com/Asqaraliyev-Faxriddin/Learning-Management-System",
      gradient: "from-purple-500 to-indigo-500",
      icon: "📚",
    },
    {
      titleKey: "telegram_bot_title",
      descKey: "telegram_bot_desc",
      techKey: "telegram_bot_tech",
      telegramUrl: "https://t.me/faxriddin_aboutbot",
      gradient: "from-amber-500 to-orange-500",
      icon: "🤖",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            {t("title")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            {t("subtitle")}
          </p>
          <div className="w-16 h-1 bg-emerald-500 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden border border-gray-100 dark:border-dark-border card-hover"
            >
              {/* Project header gradient */}
              <div
                className={`h-2 bg-gradient-to-r ${project.gradient}`}
              />

              <div className="p-6 md:p-8 flex flex-col h-[calc(100%-8px)]">
                {/* Icon & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-3xl">{project.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {t(project.titleKey)}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                  {t(project.descKey)}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {t(project.techKey)
                    .split(", ")
                    .map((tech: string) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-3 mt-auto">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/25 custom-btn"
                    >
                      <ExternalLink size={14} />
                      {t("live_demo")}
                    </a>
                  )}
                  {project.telegramUrl && (
                    <a
                      href={project.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/25 custom-btn"
                    >
                      <Send size={14} />
                      Telegram
                    </a>
                  )}
                  {project.frontendUrl && (
                    <a
                      href={project.frontendUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-500 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white transition-all duration-300"
                    >
                      <Github size={14} />
                      {t("frontend_repo")}
                    </a>
                  )}
                  {project.backendUrl && (
                    <a
                      href={project.backendUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-500 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white transition-all duration-300"
                    >
                      <Github size={14} />
                      {t("backend_repo")}
                    </a>
                  )}
                   {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-emerald-500 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-white transition-all duration-300"
                    >
                      <Github size={14} />
                      {t("source_code")}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
