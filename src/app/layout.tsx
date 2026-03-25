import type { Metadata } from "next";
import { MedievalSharp, Caudex } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";

const medievalSharp = MedievalSharp({
  weight: "400",
  variable: "--font-medieval-sharp",
  subsets: ["latin"],
  display: "swap",
});

const caudex = Caudex({
  weight: ["400", "700"],
  variable: "--font-caudex",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Torre de Babel — Construtor de Tropas",
  description:
    "Monte sua tropa de guerreiros para o jogo de mesa Torre de Babel. Escolha raças, armas, armaduras e itens mágicos.",
  keywords: [
    "Torre de Babel",
    "tabletop",
    "wargame",
    "team builder",
    "sword and sorcery",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${medievalSharp.variable} ${caudex.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
