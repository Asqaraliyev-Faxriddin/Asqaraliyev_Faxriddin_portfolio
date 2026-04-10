"use client";

import { useTranslations } from "next-intl";
import { Github, Linkedin, Send, Heart } from "lucide-react";

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("navbar");

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: tn("home"), href: "#home" },
    { label: tn("about"), href: "#about" },
    { label: tn("skills"), href: "#skills" },
    { label: tn("projects"), href: "#projects" },
    { label: tn("contact"), href: "#contact" },
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/asqaraliyev", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/asqaraliyev",
      label: "LinkedIn",
    },
    { icon: Send, href: "https://t.me/asqaraliyev", label: "Telegram" },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900/80 border-t border-gray-200 dark:border-dark-border">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold gradient-text mb-3">A.F</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {t("desc")}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider">
              {t("quick_links")}
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4 uppercase tracking-wider">
              {t("connect")}
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-gray-100 dark:bg-dark-card hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-dark-border text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center justify-center gap-1">
            © {new Date().getFullYear()} Faxriddin Asqaraliyev. {t("rights")}{" "}
            <Heart size={12} className="text-emerald-500" fill="currentColor" />
          </p>
        </div>
      </div>
    </footer>
  );
}
