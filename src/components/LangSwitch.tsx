'use client';

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

type Language = { code: 'uz' | 'ru' | 'en'; name: string };

const languages: Language[] = [
  { code: 'uz', name: "O'zbek" },
  { code: 'ru', name: "Русский" },
  { code: 'en', name: "English" },
];

const LangSwitch: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const [open, setOpen] = useState(false);

  const handleChange = (code: Language['code']) => {
    const segments = pathname.split('/');
    segments[1] = code; // [locale]
    router.push(segments.join('/'));
    setOpen(false);
  };

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="px-3 py-1 border rounded">
        {languages.find(l => l.code === currentLocale)?.name}
      </button>
      {open && (
        <div className="absolute top-full left-0 border bg-white">
          {languages.map(lang => (
            <div key={lang.code} onClick={() => handleChange(lang.code)} className="p-2 cursor-pointer hover:bg-gray-100">
              {lang.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LangSwitch;
