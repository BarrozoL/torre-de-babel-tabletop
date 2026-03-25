"use client";

import { UserPlus, Trash2, Download } from "lucide-react";
import { useTeamStore } from "@/store/team-store";
import { useUIStore } from "@/store/ui-store";
import { BudgetTracker } from "./BudgetTracker";
import { CharacterCard } from "./CharacterCard";
import { CharacterCreator } from "./CharacterCreator";
import { Button } from "@/components/ui/Button";

export function TeamDashboard() {
  const team = useTeamStore((s) => s.team);
  const setTeamName = useTeamStore((s) => s.setTeamName);
  const removeCharacter = useTeamStore((s) => s.removeCharacter);
  const resetTeam = useTeamStore((s) => s.resetTeam);
  const openCreator = useUIStore((s) => s.openCreator);
  const locale = useUIStore((s) => s.locale);

  const handleExport = () => {
    const data = JSON.stringify(team, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${team.name || "tropa"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Budget Tracker */}
      <BudgetTracker />

      {/* Team Name */}
      <div>
        <input
          type="text"
          value={team.name}
          onChange={(e) => setTeamName(e.target.value)}
          placeholder={
            locale === "en" ? "Name your warband..." : "Nomeie sua tropa..."
          }
          className="w-full text-2xl font-heading bg-transparent border-b border-[var(--border-ornate)] text-[var(--accent-gold-light)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none pb-2"
        />
      </div>

      {/* Characters */}
      {team.characters.length === 0 ? (
        <div className="card-ornate p-12 text-center">
          <UserPlus
            size={48}
            className="mx-auto mb-4 text-[var(--text-muted)]"
          />
          <p className="text-[var(--text-secondary)] font-heading text-lg mb-2">
            {locale === "en"
              ? "Your warband is empty"
              : "Sua tropa está vazia"}
          </p>
          <p className="text-[var(--text-muted)] text-sm mb-6">
            {locale === "en"
              ? "Recruit your first warrior to begin building your warband!"
              : "Recrute seu primeiro guerreiro para começar a montar sua tropa!"}
          </p>
          <Button variant="primary" size="lg" onClick={openCreator}>
            <UserPlus size={18} />
            {locale === "en" ? "Recruit First Warrior" : "Recrutar Primeiro Guerreiro"}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {team.characters.map((char) => (
            <CharacterCard
              key={char.id}
              character={char}
              onRemove={() => removeCharacter(char.id)}
            />
          ))}
        </div>
      )}

      {/* Actions */}
      {team.characters.length > 0 && (
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={openCreator}>
            <UserPlus size={16} />
            {locale === "en" ? "Recruit New Warrior" : "Recrutar Novo Guerreiro"}
          </Button>
          <Button variant="default" onClick={handleExport}>
            <Download size={16} />
            {locale === "en" ? "Export Warband" : "Exportar Tropa"}
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              const msg = locale === "en"
                ? "Are you sure you want to clear the entire warband?"
                : "Tem certeza que deseja limpar toda a tropa?";
              if (window.confirm(msg)) resetTeam();
            }}
          >
            <Trash2 size={16} />
            {locale === "en" ? "Clear Warband" : "Limpar Tropa"}
          </Button>
        </div>
      )}

      {/* Character Creator Modal */}
      <CharacterCreator />
    </div>
  );
}
