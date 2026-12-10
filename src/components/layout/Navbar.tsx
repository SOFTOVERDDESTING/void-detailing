"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { href: "#hero", label: "Главная" },
  { href: "#about", label: "О студии" },
  { href: "#services", label: "Услуги" },
  { href: "#gallery", label: "Галерея" },
  { href: "#advantages", label: "Преимущества" },
  { href: "#contacts", label: "Контакты" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Надёжно блокируем прокрутку фона, пока открыто мобильное меню
  useEffect(() => {
    if (isOpen) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalBodyPosition = document.body.style.position;
      const originalBodyTop = document.body.style.top;
      const scrollY = window.scrollY;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.position = originalBodyPosition;
        document.body.style.top = originalBodyTop;
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-[8px] border-b border-white/[.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-white tracking-tight">VOID</span>
              <span className="text-xl font-[var(--font-display)] font-bold text-accent tracking-tight">
                DETAILING
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center">
              <a
                href="#contacts"
                className="px-4 py-2 text-sm font-medium text-accent-foreground bg-accent rounded hover:bg-white transition-colors"
              >
                Запись
              </a>
            </div>

            <button
              className="md:hidden p-2 text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
            >
              {isOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Мобильное меню */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-[#0a0a0a]">
          <div className="flex flex-col justify-center items-center py-20 gap-8 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-[var(--font-display)] font-bold text-white tracking-tight hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="#contacts"
              onClick={() => setIsOpen(false)}
              className="px-6 py-3 text-sm font-medium text-accent-foreground bg-accent rounded hover:bg-white transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              Записаться
              <ArrowRight size={16} strokeWidth={2} className="shrink-0" />
            </a>
          </div>
          <div className="absolute top-0 right-0 p-4">
            <button
              className="p-2 text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsOpen(false)}
              aria-label="Закрыть меню"
            >
              <X size={24} strokeWidth={2} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
