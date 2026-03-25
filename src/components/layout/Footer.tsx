import { Swords } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border-ornate)] py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <Swords size={14} className="text-[var(--accent-gold-dark)]" />
          <span>Torre de Babel — Construtor de Tropas</span>
        </div>
        <div>
          Feito para o jogo de mesa Torre de Babel
        </div>
      </div>
    </footer>
  );
}
