"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TeamDashboard } from "@/components/builder/TeamDashboard";

export default function ConstrutorPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <TeamDashboard />
      </main>
      <Footer />
    </>
  );
}
