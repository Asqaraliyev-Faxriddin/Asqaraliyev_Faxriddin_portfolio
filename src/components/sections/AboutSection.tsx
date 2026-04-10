"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { User, MapPin, GraduationCap, Globe, Briefcase, Calendar } from "lucide-react";

export default function AboutSection() {
  const t = useTranslations("about");

  const infoItems = [
    { icon: User, label: t("name_label"), value: t("name_value") },
    { icon: Briefcase, label: t("role_label"), value: t("role_value") },
    { icon: MapPin, label: t("location_label"), value: t("location_value") },
    { icon: Globe, label: t("languages_label"), value: t("languages_value") },
  ];

  return (
    <section id="about" className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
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
          <div className="w-16 h-1 bg-emerald-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              {t("description")}
            </p>
          </motion.div>

          {/* Info grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
              {t("info_title")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border hover:border-emerald-200 dark:hover:border-emerald-800 transition-colors duration-300"
                >
                  <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                    <item.icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
