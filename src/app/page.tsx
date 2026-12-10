"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  User,
  Eye,
  Package,
  Sparkles,
  Hand,
  FileCheck,
  X as XIcon,
  ArrowRight,
  Phone,
  MapPin,
  Mail,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1764605206511-7a649d9df63b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85",
    alt: "Премиальный седан целиком на ночной улице",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1774810264256-18d20b8ae71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85",
    alt: "Детализированный кузов: фары и отражения на лаке",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1780558852671-e47265577239?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85",
    alt: "Процесс полировки кузова машинкой",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1652987086612-d948b775d358?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85",
    alt: "Нанесение защитного покрытия на кузов",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1706675804484-25f39c19e22f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85",
    alt: "Детализированный кожаный интерьер автомобиля",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1755288348835-dc6c29852299?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85",
    alt: "Премиальный автомобиль в шоуруме студии",
  },
];

const advantages = [
  {
    id: 1,
    icon: User,
    title: "Индивидуальный подход",
    description:
      "Каждый автомобиль получает персональную программу ухода, подобранную под его состояние и пожелания владельца.",
  },
  {
    id: 2,
    icon: Eye,
    title: "Внимание к деталям",
    description:
      "Мы прорабатываем каждую деталь — от швов кожи до труднодоступных участков кузова, которые остаются незамеченными.",
  },
  {
    id: 3,
    icon: Package,
    title: "Качественные материалы",
    description:
      "Используем только проверенные профессиональные материалы и оборудование для ухода за автомобилем.",
  },
  {
    id: 4,
    icon: Sparkles,
    title: "Комплексный уход",
    description:
      "Полный цикл услуг от детейлинг-мойки до защитного покрытия — всё в одной студии.",
  },
  {
    id: 5,
    icon: Hand,
    title: "Бережная работа с автомобилем",
    description:
      "Аккуратное отношение к каждому элементу авто — от лакокрасочного покрытия до обивки салона.",
  },
  {
    id: 6,
    icon: FileCheck,
    title: "Продуманный процесс обслуживания",
    description:
      "Чётко отлаженный процесс от приёма автомобиля до передачи ключей владельцу.",
  },
];

export default function Home() {
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  // Надёжно блокируем прокрутку фона при открытой галерее
  useEffect(() => {
    if (galleryModalOpen) {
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
      modalCloseButtonRef.current?.focus();
      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.position = originalBodyPosition;
        document.body.style.top = originalBodyTop;
        galleryTriggerRef.current?.focus();
        window.scrollTo(0, scrollY);
      };
    }
  }, [galleryModalOpen]);
  const [selectedImage, setSelectedImage] = useState<{ id: number; src: string; alt: string } | null>(null);
  const galleryTriggerRef = useRef<HTMLElement | null>(null);
  const modalCloseButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && galleryModalOpen) {
        setGalleryModalOpen(false);
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [galleryModalOpen]);

  // redundant effect removed – scroll lock and focus handled in the main effect above

  const [formData, setFormData] = useState<{
    name: string;
    phone: string;
    service: string;
    comment: string;
  }>({
    name: "",
    phone: "",
    service: "",
    comment: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Введите ваше имя";
    if (!formData.phone.trim()) {
      errors.phone = "Введите номер телефона";
    } else {
      const digits = formData.phone.replace(/\D/g, "");
      if (digits.length < 10) {
        errors.phone = "Введите корректный номер телефона";
      } else if (digits.length > 0 && !/^[78]/.test(digits) && !/^\+7/.test(formData.phone)) {
        errors.phone = "Введите номер в формате +7 или 8";
      } else if (/^[a-zA-Zа-яА-Я]+$/.test(formData.phone)) {
        errors.phone = "Введите корректный номер телефона";
      }
    }
    if (!formData.service) errors.service = "Выберите услугу";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-svh bg-black text-white">
      <Navbar />

      <main className="flex-1 relative overflow-hidden">
        {/* Hero секция */}
        <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=85"
              alt="Премиальный автомобиль в студии детейлинга"
              className="w-full h-full object-cover object-center opacity-85"
              priority
              fill
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute inset-0 bg-black/[.35]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center animate-fade-in animate-delay-100">
              <h1 className="font-[var(--font-display)] text-5xl md:text-7xl font-bold tracking-tighter text-white leading-tight mb-6">
                VOID DETAILING
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-300">
                Премиальный уход за автомобилем — детейлинг-мойка, полировка,
                керамическое покрытие и защита кузова для автомобилей среднего и
                премиального сегмента.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-500">
                <a
                  href="#contacts"
                  className="px-8 py-4 text-sm font-medium text-black bg-accent rounded hover:bg-white transition-colors"
                >
                  Записаться
                </a>
                <a
                  href="#services"
                  className="px-8 py-4 text-sm font-medium text-accent border border-accent rounded hover:bg-accent hover:text-black transition-colors"
                >
                  Услуги
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* О студии */}
        <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in animate-delay-100">
                <h2 className="text-4xl font-[var(--font-display)] font-bold tracking-tight text-white mb-6">
                  Уход, который сохраняет характер
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-8">
                  Детейлинг — это не просто мойка автомобиля. Это бережное
                  отношение к каждой детали, глубокая проработка поверхностей и
                  индивидуальный подход к каждому клиенту. Мы используем только
                  проверенные материалы и уделяем внимание даже тем деталям,
                  которые остаются незамеченными.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-accent">●</span>
                    <p className="text-gray-300">Качественные материалы и оборудование</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent">●</span>
                    <p className="text-gray-300">Внимание к деталям на каждом этапе</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent">●</span>
                    <p className="text-gray-300">Индивидуальный подход к каждому автомобилю</p>
                  </div>
                </div>
              </div>
              <div className="relative animate-fade-in-up animate-delay-300 overflow-hidden rounded-lg border border-white/[.05] w-full aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=85"
                  alt="Премиальный автомобиль в студии детейлинга"
                  className="w-full h-full object-cover object-center opacity-90"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/[.2]" />
              </div>
            </div>
          </div>
        </section>

        {/* Услуги */}
        <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#111111]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-[var(--font-display)] font-bold tracking-tight text-white mb-6">
                Наши услуги
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Полный комплекс ухода за автомобилем: от детейлинг-мойки до
                защиты кузова керамическим покрытием.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Детейлинг-мойка */}
              <article
                className="group relative bg-[#1a1a1a] border border-white/[.05] rounded-xl p-6 hover:border-accent/[.3] transition-all duration-300 animate-fade-in animate-delay-100"
              >
                <div className="relative h-48 overflow-hidden rounded-lg mb-6 border border-white/[.05]">
                  <Image
                    src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=85"
                    alt="Детейлинг-мойка автомобиля"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-black/[.2]" />
                </div>
                <h3 className="text-xl font-[var(--font-display)] font-bold text-white mb-3">
                  Детейлинг-мойка
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Тщательная ручная мойка с удалением сложных загрязнений и
                  подготовка кузова к дальнейшей защите.
                </p>
                <a
                  href="#contacts"
                  className="text-sm font-medium text-accent flex items-center gap-2 hover:text-white transition-colors"
                >
                  Записаться
                  <span className="text-xs">→</span>
                </a>
              </article>

              {/* Полировка кузова */}
              <article
                className="group relative bg-[#1a1a1a] border border-white/[.05] rounded-xl p-6 hover:border-accent/[.3] transition-all duration-300 animate-fade-in animate-delay-200"
              >
                <div className="relative h-48 overflow-hidden rounded-lg mb-6 border border-white/[.05]">
                  <Image
                    src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=85"
                    alt="Полировка кузова автомобиля"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-black/[.2]" />
                </div>
                <h3 className="text-xl font-[var(--font-display)] font-bold text-white mb-3">
                  Полировка кузова
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Восстановление блеска лакокрасочного покрытия, удаление микро-
                  царапин и потертостей с помощью профессиональной полировки.
                </p>
                <a
                  href="#contacts"
                  className="text-sm font-medium text-accent flex items-center gap-2 hover:text-white transition-colors"
                >
                  Записаться
                  <span className="text-xs">→</span>
                </a>
              </article>

              {/* Керамическое покрытие */}
              <article
                className="group relative bg-[#1a1a1a] border border-white/[.05] rounded-xl p-6 hover:border-accent/[.3] transition-all duration-300 animate-fade-in animate-delay-300"
              >
                <div className="relative h-48 overflow-hidden rounded-lg mb-6 border border-white/[.05]">
                  <Image
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=85"
                    alt="Керамическое покрытие автомобиля"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-black/[.2]" />
                </div>
                <h3 className="text-xl font-[var(--font-display)] font-bold text-white mb-3">
                  Керамическое покрытие
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Долговечная защита кузова от внешних воздействий с эффектом
                  гидрофобии и глубокого блеска на несколько сезонов.
                </p>
                <a
                  href="#contacts"
                  className="text-sm font-medium text-accent flex items-center gap-2 hover:text-white transition-colors"
                >
                  Записаться
                  <span className="text-xs">→</span>
                </a>
              </article>

              {/* Защитная плёнка */}
              <article
                className="group relative bg-[#1a1a1a] border border-white/[.05] rounded-xl p-6 hover:border-accent/[.3] transition-all duration-300 animate-fade-in animate-delay-100"
              >
                <div className="relative h-48 overflow-hidden rounded-lg mb-6 border border-white/[.05]">
                  <Image
                    src="https://images.unsplash.com/photo-1746079074370-f03467da3394?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=85"
                    alt="Оклейка защитной плёнкой автомобиля"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-black/[.2]" />
                </div>
                <h3 className="text-xl font-[var(--font-display)] font-bold text-white mb-3">
                  Защитная плёнка
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Оклейка кузова прозрачной полиуретановой плёнкой для защиты
                  от сколов, царапин и агрессивных химических воздействий.
                </p>
                <a
                  href="#contacts"
                  className="text-sm font-medium text-accent flex items-center gap-2 hover:text-white transition-colors"
                >
                  Записаться
                  <span className="text-xs">→</span>
                </a>
              </article>

              {/* Химчистка салона */}
              <article
                className="group relative bg-[#1a1a1a] border border-white/[.05] rounded-xl p-6 hover:border-accent/[.3] transition-all duration-300 animate-fade-in animate-delay-200"
              >
                <div className="relative h-48 overflow-hidden rounded-lg mb-6 border border-white/[.05]">
                  <Image
                    src="https://images.unsplash.com/photo-1746079074556-a91881ed66ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=85"
                    alt="Химчистка салона автомобиля"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-black/[.2]" />
                </div>
                <h3 className="text-xl font-[var(--font-display)] font-bold text-white mb-3">
                  Химчистка салона
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Глубокая чистка сидений, ковров, потолка и пластиковых
                  элементов интерьера с удалением запахов и пятен.
                </p>
                <a
                  href="#contacts"
                  className="text-sm font-medium text-accent flex items-center gap-2 hover:text-white transition-colors"
                >
                  Записаться
                  <span className="text-xs">→</span>
                </a>
              </article>

              {/* Уход за кожаным интерьером */}
              <article
                className="group relative bg-[#1a1a1a] border border-white/[.05] rounded-xl p-6 hover:border-accent/[.3] transition-all duration-300 animate-fade-in animate-delay-300"
              >
                <div className="relative h-48 overflow-hidden rounded-lg mb-6 border border-white/[.05]">
                  <Image
                    src="https://images.unsplash.com/photo-1694795457660-ae2fd927fa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=85"
                    alt="Уход за кожаным интерьером автомобиля"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-black/[.2]" />
                </div>
                <h3 className="text-xl font-[var(--font-display)] font-bold text-white mb-3">
                  Уход за кожаным интерьером
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Увлажнение, защита и восстановление кожаной обивки салона.
                  Предупреждение трещин и выцветания кожи.
                </p>
                <a
                  href="#contacts"
                  className="text-sm font-medium text-accent flex items-center gap-2 hover:text-white transition-colors"
                >
                  Записаться
                  <span className="text-xs">→</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Галерея */}
        <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-fade-in animate-delay-100">
              <h2 className="text-4xl font-[var(--font-display)] font-bold tracking-tight text-white mb-6">
                Галерея работ
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Примеры автомобилей после прохождения детейлинга в нашей студии.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {galleryImages.map((img) => (
                <article
                  key={img.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Открыть фото: ${img.alt}`}
                  className="relative group overflow-hidden rounded-xl border border-white/[.05] bg-black cursor-pointer h-48 md:h-64 focus:outline-none focus:ring-2 focus:ring-accent"
                  onClick={(e) => {
                    galleryTriggerRef.current = e.currentTarget as HTMLElement;
                    setSelectedImage(img);
                    setGalleryModalOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      galleryTriggerRef.current = e.currentTarget as HTMLElement;
                      setSelectedImage(img);
                      setGalleryModalOpen(true);
                    }
                  }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/[.4] group-hover:bg-black/[.2] transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-2 text-accent">
                      <span className="text-sm font-medium">Посмотреть</span>
                      <ArrowRight size={16} strokeWidth={2} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Модальное окно галереи */}
        {galleryModalOpen && selectedImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.alt}
            className="fixed inset-0 z-50 bg-black/[.95] flex items-center justify-center p-4"
            onClick={(e) => {
              const overlay = e.currentTarget; const content = overlay.querySelector('.modal-content'); if (!content?.contains(e.target as Node)) {
                setGalleryModalOpen(false);
                setSelectedImage(null);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                const focusable = e.currentTarget.querySelectorAll<HTMLElement>(
                  'button:not([disabled])'
                );
                if (focusable.length === 0) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                  e.preventDefault();
                  last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault();
                  first.focus();
                }
              }
            }}
          >
            <div className="relative w-full max-w-4xl flex flex-col modal-content">
              <button
                ref={modalCloseButtonRef}
                onClick={() => {
                  setGalleryModalOpen(false);
                  setSelectedImage(null);
                }}
                className="absolute -top-12 right-0 z-10 p-2 text-accent hover:text-white transition-colors"
                aria-label="Закрыть просмотр"
              >
                <XIcon size={24} strokeWidth={2} />
              </button>
              <div className="relative w-full h-[70vh]">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="object-contain border border-white/[.1] rounded-lg shadow-2xl"
                  fill
                  sizes="(max-width: 896px) 100vw, 896px"
                />
              </div>
              <p className="mt-4 text-center text-gray-300 text-sm">
                {selectedImage.alt}
              </p>
            </div>
          </div>
        )}

        {/* Преимущества */}
        <section id="advantages" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#111111]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 animate-fade-in animate-delay-100">
              <h2 className="text-4xl font-[var(--font-display)] font-bold tracking-tight text-white mb-6">
                Наши преимущества
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Почему владельцы автомобилей доверяют нам свои машины.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {advantages.map((adv) => {
                const Icon = adv.icon;
                return (
                  <article
                    key={adv.id}
                    className="group relative bg-[#1a1a1a] border border-white/[.05] rounded-xl p-8 hover:border-accent/[.3] transition-all duration-300 animate-fade-in-up"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent/[.1] flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-colors mb-6">
                      <Icon size={24} strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-[var(--font-display)] font-bold text-white mb-3">
                      {adv.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {adv.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Контакты */}
        <section id="contacts" className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="animate-fade-in animate-delay-100">
                <h2 className="text-4xl font-[var(--font-display)] font-bold tracking-tight text-white mb-6">
                  Запишитесь на детейлинг
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-8">
                  Оставьте заявку, и мы свяжемся с вами для уточнения деталей и
                  записи на удобное время.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded bg-accent/[.1] flex items-center justify-center text-accent flex-shrink-0">
                      <MapPin size={20} strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-300">Адрес</p>
                      <p className="text-sm text-gray-400">
                        г. Москва, demonstration address (заглушка)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded bg-accent/[.1] flex items-center justify-center text-accent flex-shrink-0">
                      <Phone size={20} strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-300">Телефон</p>
                      <p className="text-sm text-gray-400">
                        +7 (000) 000-00-00 (заглушка)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded bg-accent/[.1] flex items-center justify-center text-accent flex-shrink-0">
                      <Mail size={20} strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-300">E-mail</p>
                      <p className="text-sm text-gray-400">
                        demo@void-detailing.ru (заглушка)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded bg-accent/[.1] flex items-center justify-center text-accent flex-shrink-0">
                      <span className="text-xs font-medium">Пн–Пт</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-300">График работы</p>
                      <p className="text-sm text-gray-400">
                        10:00 — 20:00 (заглушка)
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/[.05]">
                    <p className="text-xs text-gray-500 mb-4">
                      ⚠️ Все контактные данные являются вымышленными
                      демонстрационными заглушками. Компания VOID DETAILING не
                      существует в реальности.
                    </p>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("booking-form")?.scrollIntoView();
                      }}
                      className="px-8 py-4 text-sm font-medium text-black bg-accent rounded hover:bg-white transition-colors inline-block"
                    >
                      Записаться
                    </a>
                  </div>
                </div>
              </div>

              <div className="animate-fade-in-up animate-delay-300">
                <div className="bg-[#1a1a1a] border border-white/[.05] rounded-xl p-8 md:p-12">
                  <h3 className="text-2xl font-[var(--font-display)] font-bold text-white mb-6">
                    Отправить заявку
                  </h3>
                  <p className="text-sm text-gray-400 mb-6">
                    Форма является демонстрационной. Данные не отправляются на
                    сервер и не сохраняются.
                  </p>

                  <form
                    id="booking-form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Имя
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Иван Иванов"
                          className="w-full px-4 py-3 rounded bg-black border border-white/[.1] text-white focus:border-accent focus:outline-none transition-colors"
                          disabled={formSubmitted}
                        />
                        {formErrors.name && (
                          <p className="text-xs text-red-400 mt-1">
                            {formErrors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Телефон
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+7 (___) ___-__-__"
                          className="w-full px-4 py-3 rounded bg-black border border-white/[.1] text-white focus:border-accent focus:outline-none transition-colors"
                          disabled={formSubmitted}
                        />
                        {formErrors.phone && (
                          <p className="text-xs text-red-400 mt-1">
                            {formErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Услуга
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded bg-black border border-white/[.1] text-white focus:border-accent focus:outline-none transition-colors"
                        disabled={formSubmitted}
                      >
                        <option value="">Выберите услугу</option>
                        <option value="detailing-wash">Детейлинг-мойка</option>
                        <option value="polishing">Полировка кузова</option>
                        <option value="ceramic">Керамическое покрытие</option>
                        <option value="ppf">Защитная плёнка</option>
                        <option value="interior-cleaning">Химчистка салона</option>
                        <option value="leather-care">Уход за кожаным интерьером</option>
                      </select>
                      {formErrors.service && (
                        <p className="text-xs text-red-400 mt-1">
                          {formErrors.service}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Комментарий
                      </label>
                      <textarea
                        value={formData.comment}
                        onChange={(e) =>
                          setFormData({ ...formData, comment: e.target.value })
                        }
                        rows={3}
                        placeholder="Дополнительные пожелания..."
                        className="w-full px-4 py-3 rounded bg-black border border-white/[.1] text-white focus:border-accent focus:outline-none transition-colors"
                        disabled={formSubmitted}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={formSubmitted}
                      className="w-full px-6 py-3 text-sm font-medium text-black bg-accent rounded hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formSubmitted
                        ? "Отправлено (демо-режим)"
                        : "Отправить заявку"}
                    </button>
                    {formSubmitted && (
                      <div className="mt-4 p-4 rounded bg-green-500/[.1] border border-green-500/[.2]">
                        <p className="text-sm text-green-400">
                          Заявка отправлена в демонстрационном режиме. Данные
                          не передаются на сервер. Свяжитесь с нами по телефону
                          выше для реальной записи.
                        </p>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
