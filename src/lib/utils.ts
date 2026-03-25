import { type LocalizedText } from "@/types/game";

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatCoins(amount: number): string {
  return amount.toLocaleString();
}

export function localized(
  text: LocalizedText,
  locale: string = "pt-BR"
): string {
  return locale === "en" ? text.en : text.ptBR;
}
