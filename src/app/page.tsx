"use client";

import React from "react";
import Link from "next/link";
import { Swords, Shield, Sparkles, Users, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useUIStore } from "@/store/ui-store";

function EmberParticles() {
  const [embers, setEmbers] = React.useState<
    { left: string; bottom: string; duration: string; delay: string; opacity: number; size: string }[]
  >([]);

  React.useEffect(() => {
    setEmbers(
      Array.from({ length: 20 }).map(() => ({
        left: `${Math.random() * 100}%`,
        bottom: `${Math.random() * 20}%`,
        duration: `${3 + Math.random() * 5}s`,
        delay: `${Math.random() * 5}s`,
        opacity: 0.3 + Math.random() * 0.5,
        size: `${2 + Math.random() * 3}px`,
      }))
    );
  }, []);

  if (embers.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {embers.map((ember, i) => (
        <div
          key={i}
          className="ember"
          style={{
            left: ember.left,
            bottom: ember.bottom,
            animationDuration: ember.duration,
            animationDelay: ember.delay,
            opacity: ember.opacity,
            width: ember.size,
            height: ember.size,
          }}
        />
      ))}
    </div>
  );
}

const FEATURES = [
  {
    icon: Users,
    titlePtBR: "6 Raças Únicas",
    titleEn: "6 Unique Races",
    descPtBR: "Humanos, Anões, Orcs, Elfos, Ogros e Goblins — cada um com habilidades raciais distintas.",
    descEn: "Humans, Dwarves, Orcs, Elves, Ogres, and Goblins — each with distinct racial abilities.",
  },
  {
    icon: Swords,
    titlePtBR: "45+ Armas",
    titleEn: "45+ Weapons",
    descPtBR: "De espadas simples a armas mágicas lendárias, cada uma com habilidades únicas de combate.",
    descEn: "From simple swords to legendary magical weapons, each with unique combat abilities.",
  },
  {
    icon: Shield,
    titlePtBR: "30+ Armaduras",
    titleEn: "30+ Armors",
    descPtBR: "Armaduras leves, médias e pesadas, incluindo variantes mágicas com poderes especiais.",
    descEn: "Light, medium, and heavy armors, including magical variants with special powers.",
  },
  {
    icon: Sparkles,
    titlePtBR: "60+ Itens",
    titleEn: "60+ Items",
    descPtBR: "Itens mágicos, colares, anéis e consumíveis para personalizar cada guerreiro.",
    descEn: "Magical items, necklaces, rings, and consumables to customize each warrior.",
  },
];

export default function HomePage() {
  const locale = useUIStore((s) => s.locale);
  const isEn = locale === "en";

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] via-transparent to-[var(--bg-primary)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,69,26,0.08)_0%,transparent_60%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
          <EmberParticles />

          <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-fire mb-2 leading-tight">
              Torre de Babel
            </h1>

            <div className="flex items-center justify-center gap-3 my-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--accent-gold-dark)]" />
              <Swords size={20} className="text-[var(--accent-gold)]" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--accent-gold-dark)]" />
            </div>

            <h2 className="font-heading text-xl sm:text-2xl text-[var(--accent-gold-light)] mb-4">
              {isEn ? "Warband Builder" : "Construtor de Tropas"}
            </h2>

            <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-lg mx-auto">
              {isEn
                ? "Build your warband of warriors with 1000 silver coins. Choose from unique races, legendary weapons, magical armors, and arcane items."
                : "Monte seu bando de guerreiros com 1000 moedas de prata. Escolha entre raças únicas, armas lendárias, armaduras mágicas e itens arcanos."}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/construtor">
                <Button variant="primary" size="lg">
                  <Swords size={18} />
                  {isEn ? "Recruit Your Warband" : "Recrutar Sua Tropa"}
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/equipamentos">
                <Button variant="default" size="lg">
                  {isEn ? "View Equipment" : "Ver Equipamentos"}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((feature, i) => (
              <Card key={i} variant="ornate" className="text-center">
                <feature.icon size={32} className="mx-auto mb-3 text-[var(--accent-gold)]" />
                <h3 className="font-heading text-lg text-[var(--accent-gold-light)] mb-2">
                  {isEn ? feature.titleEn : feature.titlePtBR}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {isEn ? feature.descEn : feature.descPtBR}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 px-4 bg-[var(--bg-secondary)]/30">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl text-[var(--accent-gold-light)] mb-8">
              {isEn ? "How it Works" : "Como Funciona"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: "1", titlePtBR: "Escolha Raças", titleEn: "Choose Races", descPtBR: "Selecione entre 6 raças com habilidades únicas para cada guerreiro.", descEn: "Select from 6 races with unique abilities for each warrior." },
                { step: "2", titlePtBR: "Equipe Seus Guerreiros", titleEn: "Equip Your Warriors", descPtBR: "Armas, armaduras, itens mágicos e consumíveis — sem limites de criatividade.", descEn: "Weapons, armor, magical items, and consumables — unlimited creativity." },
                { step: "3", titlePtBR: "Batalhe!", titleEn: "Battle!", descPtBR: "Exporte sua tropa com todos os detalhes e leve para o campo de batalha.", descEn: "Export your warband with all details and take it to the battlefield." },
              ].map((s) => (
                <div key={s.step}>
                  <div className="w-10 h-10 mx-auto mb-3 rounded-full border border-[var(--accent-gold)] flex items-center justify-center font-heading text-[var(--accent-gold-light)]">
                    {s.step}
                  </div>
                  <h3 className="font-heading text-base text-[var(--text-primary)] mb-1">
                    {isEn ? s.titleEn : s.titlePtBR}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {isEn ? s.descEn : s.descPtBR}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
