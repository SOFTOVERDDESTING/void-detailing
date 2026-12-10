import Link from "next/link";

const footerLinks = [
  { href: "#hero", label: "Главная" },
  { href: "#about", label: "О студии" },
  { href: "#services", label: "Услуги" },
  { href: "#gallery", label: "Галерея" },
  { href: "#advantages", label: "Преимущества" },
  { href: "#contacts", label: "Контакты" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[.05] bg-black pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-bold text-white tracking-tight">VOID</span>
              <span className="text-2xl font-[var(--font-display)] font-bold text-accent tracking-tight">
                DETAILING
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Премиальная студия детейлинга автомобилей. Профессиональный уход,
              защита кузова и химчистка салона.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-white mb-4 uppercase tracking-wider">Разделы</p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[.05] pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>© 2026 VOID DETAILING</span>
            <span>— Демонстрационный проект</span>
          </div>
          <p className="text-xs text-gray-500">
            Все контактные данные и цены являются вымышленными демонстрационными заглушками.
          </p>
        </div>
      </div>
    </footer>
  );
}
