"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Swords, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";

const NAV_LINKS = [
  { href: "/", labelPtBR: "Início", labelEn: "Home" },
  { href: "/construtor", labelPtBR: "Construtor", labelEn: "Builder" },
  { href: "/equipamentos", labelPtBR: "Equipamentos", labelEn: "Equipment" },
];

export function Header() {
  const pathname = usePathname();
  const locale = useUIStore((s) => s.locale);
  const setLocale = useUIStore((s) => s.setLocale);

  const toggleLocale = () => {
    const newLocale = locale === "pt-BR" ? "en" : "pt-BR";
    setLocale(newLocale);
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`;
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-ornate)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Swords
            size={24}
            className="text-[var(--accent-gold)] group-hover:text-[var(--accent-gold-light)] transition-colors"
          />
          <span className="font-heading text-lg text-[var(--accent-gold-light)] hidden sm:inline">
            Torre de Babel
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-1.5 text-sm font-heading rounded transition-colors",
                pathname === link.href
                  ? "text-[var(--accent-gold-light)] bg-[var(--accent-gold-dark)]/20"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {locale === "en" ? link.labelEn : link.labelPtBR}
            </Link>
          ))}

          {/* Language toggle */}
          <button
            onClick={toggleLocale}
            className="ml-2 p-1.5 text-[var(--text-muted)] hover:text-[var(--accent-gold-light)] transition-colors"
            title={locale === "pt-BR" ? "Switch to English" : "Mudar para Português"}
          >
            <Globe size={18} />
          </button>
        </nav>
      </div>
    </header>
  );
}
