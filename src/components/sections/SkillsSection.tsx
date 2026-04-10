"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillGroup {
  title: string;
  skills: Skill[];
}

export default function SkillsSection() {
  const t = useTranslations("skills");

  const skillGroups: SkillGroup[] = [
    {
      title: t("frontend"),
      skills: [
        { name: "React / Next.js", level: 90, color: "from-cyan-400 to-blue-500" },
        { name: "TypeScript", level: 85, color: "from-blue-400 to-blue-600" },
        { name: "Tailwind CSS", level: 92, color: "from-teal-400 to-cyan-500" },
        { name: "HTML / CSS", level: 95, color: "from-orange-400 to-red-500" },
        { name: "React Native", level: 70, color: "from-purple-400 to-indigo-500" },
      ],
    },
    {
      title: t("backend"),
      skills: [
        { name: "Node.js / Express", level: 88, color: "from-green-400 to-emerald-600" },
        { name: "NestJS", level: 80, color: "from-red-400 to-pink-500" },
        { name: "PostgreSQL", level: 82, color: "from-blue-500 to-indigo-600" },
        { name: "MongoDB", level: 78, color: "from-green-500 to-lime-500" },
        { name: "REST API / WebSocket", level: 85, color: "from-amber-400 to-orange-500" },
      ],
    },
    {
      title: t("tools"),
      skills: [
        { name: "Git / GitHub", level: 90, color: "from-gray-500 to-gray-700" },
        { name: "Docker", level: 65, color: "from-blue-400 to-cyan-500" },
        { name: "n8n / Automation", level: 75, color: "from-emerald-400 to-green-600" },
        { name: "Figma", level: 70, color: "from-purple-400 to-pink-500" },
        { name: "Linux / CLI", level: 72, color: "from-yellow-400 to-amber-500" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24">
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

        {/* Skill groups */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: gi * 0.15 }}
              className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-gray-100 dark:border-dark-border card-hover"
            >
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                {group.title}
              </h3>

              <div className="space-y-5">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + si * 0.08 }}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: 0.3 + si * 0.1,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
