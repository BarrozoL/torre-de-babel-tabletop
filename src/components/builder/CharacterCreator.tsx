"use client";

import { useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { ArrowLeft, ArrowRight, Check, UserPlus } from "lucide-react";
import type { Character, CreatorStep } from "@/types/builder";
import type { RaceId, Armor, Weapon, MagicItem, Necklace, Ring, Consumable } from "@/types/game";
import { getRaceById } from "@/data/races";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StatBlock } from "@/components/ui/StatBlock";
import { CoinDisplay } from "@/components/ui/CoinDisplay";
import { RaceSelector } from "./RaceSelector";
import { EquipmentPanel } from "./EquipmentPanel";
import { CharacterCard } from "./CharacterCard";
import { useUIStore } from "@/store/ui-store";
import { useTeamStore } from "@/store/team-store";
import { characterCost } from "@/lib/budget";
import { addWeaponToSet } from "@/lib/validation";
import { localized, cn } from "@/lib/utils";

const STEPS: { id: CreatorStep; labelPtBR: string; labelEn: string }[] = [
  { id: "race", labelPtBR: "Raça", labelEn: "Race" },
  { id: "config", labelPtBR: "Configurar", labelEn: "Configure" },
  { id: "equip", labelPtBR: "Equipar", labelEn: "Equip" },
  { id: "review", labelPtBR: "Revisão", labelEn: "Review" },
];

function createBlankCharacter(): Character {
  return {
    id: uuidv4(),
    name: "",
    raceId: "human",
    isElite: false,
    armor: null,
    magicItem: null,
    necklace: null,
    rings: [null, null],
    weaponSets: [
      { slot1: null, slot2: null },
      { slot1: null, slot2: null },
    ],
    consumables: [],
  };
}

export function CharacterCreator() {
  const isOpen = useUIStore((s) => s.isCreatorOpen);
  const closeCreator = useUIStore((s) => s.closeCreator);
  const locale = useUIStore((s) => s.locale);

  const addCharacter = useTeamStore((s) => s.addCharacter);
  const getRemaining = useTeamStore((s) => s.getRemaining);

  const [step, setStep] = useState<CreatorStep>("race");
  const [char, setChar] = useState<Character>(createBlankCharacter);

  const race = getRaceById(char.raceId);
  const cost = characterCost(char);
  const remaining = getRemaining();
  const isOgre = char.raceId === "ogre";

  const handleSelectRace = useCallback((raceId: RaceId) => {
    setChar((prev) => ({ ...prev, raceId, id: prev.id }));
    setStep("config");
  }, []);

  const handleConfirm = useCallback(() => {
    addCharacter(char);
    setChar(createBlankCharacter());
    setStep("race");
    closeCreator();
  }, [char, addCharacter, closeCreator]);

  const handleClose = useCallback(() => {
    setChar(createBlankCharacter());
    setStep("race");
    closeCreator();
  }, [closeCreator]);

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={locale === "en" ? "Recruit Warrior" : "Recrutar Guerreiro"}
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <button
              onClick={() => i < stepIndex && setStep(s.id)}
              disabled={i > stepIndex}
              className={cn(
                "flex items-center gap-1.5 px-2 py-1 rounded text-xs font-heading transition-all",
                step === s.id
                  ? "bg-[var(--accent-gold-dark)]/30 text-[var(--accent-gold-light)] border border-[var(--accent-gold-dark)]"
                  : i < stepIndex
                  ? "text-[var(--accent-gold)] cursor-pointer hover:text-[var(--accent-gold-light)]"
                  : "text-[var(--text-muted)] cursor-not-allowed"
              )}
            >
              <span className="w-5 h-5 flex items-center justify-center rounded-full border border-current text-[0.625rem]">
                {i < stepIndex ? <Check size={10} /> : i + 1}
              </span>
              <span className="hidden sm:inline">
                {locale === "en" ? s.labelEn : s.labelPtBR}
              </span>
            </button>
            {i < STEPS.length - 1 && (
              <div className="w-4 h-px bg-[var(--border-ornate)]" />
            )}
          </div>
        ))}

        {/* Running cost */}
        <div className="ml-auto">
          <CoinDisplay amount={cost} size="md" />
        </div>
      </div>

      {/* Step 1: Race */}
      {step === "race" && (
        <RaceSelector onSelect={handleSelectRace} remainingBudget={remaining} />
      )}

      {/* Step 2: Config */}
      {step === "config" && race && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <h3 className="font-heading text-xl" style={{ color: race.accentColor }}>
              {localized(race.name, locale)}
            </h3>
            <CoinDisplay amount={race.cost} />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm text-[var(--text-secondary)] mb-1 font-heading">
              {locale === "en" ? "Warrior Name" : "Nome do Guerreiro"}
            </label>
            <input
              type="text"
              value={char.name}
              onChange={(e) => setChar((prev) => ({ ...prev, name: e.target.value }))}
              placeholder={locale === "en" ? "Enter name..." : "Digite o nome..."}
              className="w-full px-3 py-2 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold-dark)] focus:outline-none"
            />
          </div>

          {/* Elite Toggle */}
          <button
            onClick={() => setChar((prev) => ({ ...prev, isElite: !prev.isElite }))}
            className={cn(
              "w-full flex items-center justify-between p-3 rounded border transition-all",
              char.isElite
                ? "border-[var(--accent-gold)] bg-[var(--accent-gold-dark)]/20"
                : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-ornate)]"
            )}
          >
            <div>
              <span className="font-heading text-sm text-[var(--text-primary)]">
                {locale === "en" ? "Elite Upgrade" : "Upgrade Elite"}
              </span>
              <span className="block text-xs text-[var(--text-secondary)]">
                +3 {locale === "en" ? "Hit Points" : "Pontos de Vida"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CoinDisplay amount={65} size="sm" />
              {char.isElite && <Badge variant="elite" size="sm">Elite</Badge>}
            </div>
          </button>

          {/* Stats */}
          <StatBlock
            stats={race.stats}
            bonusHp={char.isElite ? race.eliteHpBonus : 0}
          />

          {/* Racial info */}
          <div className="card-parchment p-3">
            <Badge variant="magic" size="sm">
              {localized(race.racialAbility.name, locale)}
            </Badge>
            <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
              {localized(race.racialAbility.description, locale)}
            </p>
          </div>

          {race.specialTraits?.map((trait, i) => (
            <div key={i} className="card-parchment p-3">
              <Badge variant="fire" size="sm">
                {localized(trait.name, locale)}
              </Badge>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {localized(trait.description, locale)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Step 3: Equip */}
      {step === "equip" && (
        <EquipmentPanel
          character={char}
          remainingBudget={remaining - cost}
          isOgre={isOgre}
          onEquipArmor={(armor) => setChar((prev) => ({ ...prev, armor }))}
          onEquipWeapon={(weapon, setIdx) =>
            setChar((prev) => {
              const newSets = [...prev.weaponSets] as [typeof prev.weaponSets[0], typeof prev.weaponSets[1]];
              newSets[setIdx] = addWeaponToSet(newSets[setIdx], weapon, isOgre);
              return { ...prev, weaponSets: newSets };
            })
          }
          onEquipMagicItem={(item) => setChar((prev) => ({ ...prev, magicItem: item }))}
          onEquipNecklace={(necklace) => setChar((prev) => ({ ...prev, necklace }))}
          onEquipRing={(ring) =>
            setChar((prev) => {
              const newRings = [...prev.rings] as [Ring | null, Ring | null];
              if (!newRings[0]) newRings[0] = ring;
              else if (!newRings[1]) newRings[1] = ring;
              return { ...prev, rings: newRings };
            })
          }
          onEquipConsumable={(consumable) =>
            setChar((prev) => ({
              ...prev,
              consumables: [...prev.consumables, consumable],
            }))
          }
          onRemoveArmor={() => setChar((prev) => ({ ...prev, armor: null }))}
          onRemoveWeapon={(setIdx, slotIdx) =>
            setChar((prev) => {
              const newSets = [...prev.weaponSets] as [typeof prev.weaponSets[0], typeof prev.weaponSets[1]];
              if (slotIdx === 0) newSets[setIdx] = { slot1: null, slot2: newSets[setIdx].slot2 };
              else newSets[setIdx] = { slot1: newSets[setIdx].slot1, slot2: null };
              return { ...prev, weaponSets: newSets };
            })
          }
          onRemoveMagicItem={() => setChar((prev) => ({ ...prev, magicItem: null }))}
          onRemoveNecklace={() => setChar((prev) => ({ ...prev, necklace: null }))}
          onRemoveRing={(idx) =>
            setChar((prev) => {
              const newRings = [...prev.rings] as [Ring | null, Ring | null];
              newRings[idx] = null;
              return { ...prev, rings: newRings };
            })
          }
          onRemoveConsumable={(idx) =>
            setChar((prev) => ({
              ...prev,
              consumables: prev.consumables.filter((_, i) => i !== idx),
            }))
          }
        />
      )}

      {/* Step 4: Review */}
      {step === "review" && (
        <CharacterCard character={char} />
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-6 pt-4 border-t border-[var(--border-ornate)]">
        <Button
          variant="ghost"
          onClick={() => {
            if (stepIndex === 0) handleClose();
            else setStep(STEPS[stepIndex - 1].id);
          }}
        >
          <ArrowLeft size={16} />
          {stepIndex === 0
            ? (locale === "en" ? "Cancel" : "Cancelar")
            : (locale === "en" ? "Back" : "Voltar")}
        </Button>

        {step === "race" ? (
          <div />
        ) : step !== "review" ? (
          <Button
            variant="primary"
            onClick={() => setStep(STEPS[stepIndex + 1].id)}
          >
            {locale === "en" ? "Next" : "Próximo"}
            <ArrowRight size={16} />
          </Button>
        ) : (
          <Button variant="primary" onClick={handleConfirm}>
            <UserPlus size={16} />
            {locale === "en" ? "Confirm Recruitment" : "Confirmar Recrutamento"}
          </Button>
        )}
      </div>
    </Modal>
  );
}
