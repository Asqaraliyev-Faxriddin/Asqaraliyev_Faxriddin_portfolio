'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

type Language = { code: 'uz' | 'ru' | 'en'; label: string };

const languages: Language[] = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

const LangSwitch: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // tashqariga bosilganda yopiladi
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const changeLang = (code: Language['code']) => {
    const segments = pathname.split('/');
    segments[1] = code;
    router.push(segments.join('/'));
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium
        rounded-full border border-gray-300 dark:border-gray-700
        text-gray-700 dark:text-gray-200
        hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        {locale.toUpperCase()}
        <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>

      {/* Dropdown */}
      <div
        className={`absolute right-0 mt-2 w-16 rounded-xl overflow-hidden
        border border-gray-200 dark:border-gray-700
        bg-white dark:bg-gray-900 shadow-md
        transform transition-all duration-200 origin-top
        ${open ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
      >
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => changeLang(lang.code)}
            className={`w-full px-3 py-2 text-xs text-center transition
            ${
              locale === lang.code
                ? 'bg-emerald-500 text-white'
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LangSwitch;
