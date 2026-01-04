'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import LangSwitch from './LangSwitch';
import ThemeToggle from './ThemeToggle';

const Navbar: React.FC = () => {
  const t = useTranslations('navbar');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: t('home'), href: '/' },
    { label: t('about'), href: '/about' },
    { label: t('skills'), href: '/skills' },
    { label: t('projects'), href: '/projects' },
    { label: t('contact'), href: '/contact' },
  ];

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto h-16 px-4 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image src="/images/logo.png" alt="Logo" width={70} height={24} />
          </Link>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-gray-800 dark:text-gray-100
                after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0
                after:bg-emerald-500 after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* kichraytirilgan, shakl berilgan */}
            <div className="flex items-center gap-1 px-2 py-1  border-gray-300 dark:border-gray-700">
              <LangSwitch />
              <ThemeToggle />
            </div>

            {/* Mobile button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden ml-2 text-gray-800 dark:text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* OVERLAY */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300
        ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      />

      {/* MOBILE DRAWER */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white dark:bg-gray-900 z-50
        transform transition-all duration-300 ease-in-out
        ${menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}
      >
        {/* top line */}
        <div className="h-16 flex items-center justify-between px-4 border-b dark:border-gray-800">
          <Image src="/images/logo.png" alt="Logo" width={60} height={22} />
          <button onClick={() => setMenuOpen(false)}>
            ✕
          </button>
        </div>

        {/* menu */}
        <nav className="flex flex-col gap-4 px-6 py-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-800 dark:text-gray-100 text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* bottom line + controls */}
        <div className="mt-auto px-6 py-4 border-t dark:border-gray-800">
          <div className="flex justify-center">
            <div className="px-3 py-1  text-sm">
              <LangSwitch />
              <ThemeToggle />

            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
