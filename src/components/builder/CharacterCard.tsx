"use client";

import {
  Shield,
  Swords,
  Sparkles,
  CircleDot,
  FlaskConical,
  Gem,
  Trash2,
  Edit,
} from "lucide-react";
import type { Character } from "@/types/builder";
import type { Ability, Weapon } from "@/types/game";
import { getRaceById } from "@/data/races";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatBlock } from "@/components/ui/StatBlock";
import { CoinDisplay } from "@/components/ui/CoinDisplay";
import { Button } from "@/components/ui/Button";
import { useCharacterCost } from "@/hooks/use-character-cost";
import { useUIStore } from "@/store/ui-store";
import { localized, cn } from "@/lib/utils";

interface CharacterCardProps {
  character: Character;
  onRemove?: () => void;
  onEdit?: () => void;
  compact?: boolean;
}

function AbilityBlock({ ability, locale }: { ability: Ability; locale: string }) {
  return (
    <div className="ml-4 mb-2 last:mb-0">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-[var(--accent-gold-light)]">
          {localized(ability.name, locale)}
        </span>
        {ability.paCost !== undefined && (
          <Badge variant="neutral" size="sm">
            {ability.paCost} P.A.
          </Badge>
        )}
      </div>
      <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
        {localized(ability.description, locale)}
      </p>
    </div>
  );
}

function WeaponBlock({ weapon, locale }: { weapon: Weapon; locale: string }) {
  return (
    <div className="card-parchment p-3 mb-2">
      <div className="flex items-center justify-between mb-1">
        <span className={cn(
          "font-heading text-sm",
          weapon.isMagical ? "text-magical" : "text-[var(--text-primary)]"
        )}>
          {localized(weapon.name, locale)}
        </span>
        <div className="flex items-center gap-2">
          <Badge variant={weapon.isShield ? "gold" : "neutral"} size="sm">
            {weapon.handSize}
          </Badge>
          <CoinDisplay amount={weapon.cost} size="sm" />
        </div>
      </div>

      {/* Weapon stats */}
      {!weapon.isShield && (
        <div className="grid grid-cols-4 gap-2 mb-2 text-xs">
          <div className="text-center">
            <div className="text-[var(--text-muted)]">Dano</div>
            <div className="text-[var(--accent-fire-glow)] font-bold">
              {weapon.weaponStats.damage}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[var(--text-muted)]">Força</div>
            <div className="text-[var(--accent-gold-light)] font-bold">
              {weapon.weaponStats.strength}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[var(--text-muted)]">Penetração</div>
            <div className="text-[var(--accent-magic-glow)] font-bold">
              {weapon.weaponStats.penetration}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[var(--text-muted)]">Alcance</div>
            <div className="text-[var(--text-primary)] font-bold">
              {weapon.weaponStats.range}
            </div>
          </div>
        </div>
      )}

      {/* Description */}
      <p className="text-xs text-[var(--text-secondary)] mb-2 italic">
        {localized(weapon.description, locale)}
      </p>

      {/* Special rules */}
      {weapon.specialRules && (
        <p className="text-xs text-[var(--accent-fire)] mb-2">
          ⚠ {localized(weapon.specialRules, locale)}
        </p>
      )}

      {/* Abilities */}
      {weapon.abilities.map((ability, i) => (
        <AbilityBlock key={i} ability={ability} locale={locale} />
      ))}
    </div>
  );
}

function SectionDivider({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="ornament-divider my-3">
      <Icon size={14} className="ornament-divider-icon" />
      <span className="font-heading text-xs text-[var(--accent-gold-dark)] uppercase tracking-wider">
        {label}
      </span>
      <Icon size={14} className="ornament-divider-icon" />
    </div>
  );
}

export function CharacterCard({
  character,
  onRemove,
  onEdit,
  compact = false,
}: CharacterCardProps) {
  const race = getRaceById(character.raceId);
  const costs = useCharacterCost(character);
  const locale = useUIStore((s) => s.locale);

  if (!race) return null;

  return (
    <Card variant="ornate" className="relative">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-heading text-xl text-[var(--text-primary)]">
            {character.name || localized(race.name, locale)}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge
              variant="gold"
              size="sm"
              className="!border-0"
              style={{ backgroundColor: race.accentColor + "30", color: race.accentColor } as React.CSSProperties}
            >
              {localized(race.name, locale)}
            </Badge>
            {character.isElite && (
              <Badge variant="elite" size="sm">
                Elite
              </Badge>
            )}
          </div>
        </div>
        <div className="text-right">
          <CoinDisplay amount={costs.total} size="lg" />
          <div className="flex gap-1 mt-1">
            {onEdit && (
              <Button variant="ghost" size="sm" onClick={onEdit}>
                <Edit size={14} />
              </Button>
            )}
            {onRemove && (
              <Button variant="ghost" size="sm" onClick={onRemove}>
                <Trash2 size={14} className="text-[var(--accent-fire)]" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <StatBlock
        stats={race.stats}
        bonusHp={character.isElite ? race.eliteHpBonus : 0}
        className="mb-3"
      />

      {/* Racial Ability */}
      <div className="mb-3">
        <Badge variant="magic" size="sm">
          {localized(race.racialAbility.name, locale)}
        </Badge>
        {race.racialAbility.paCost !== undefined && (
          <Badge variant="neutral" size="sm" className="ml-1">
            {race.racialAbility.paCost} P.A.
          </Badge>
        )}
        <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
          {localized(race.racialAbility.description, locale)}
        </p>
      </div>

      {/* Special Traits (Ogre) */}
      {race.specialTraits?.map((trait, i) => (
        <div key={i} className="mb-2">
          <Badge variant="fire" size="sm">
            {localized(trait.name, locale)}
          </Badge>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
            {localized(trait.description, locale)}
          </p>
        </div>
      ))}

      {!compact && (
        <>
          {/* Armor */}
          {character.armor && (
            <>
              <SectionDivider icon={Shield} label={locale === "en" ? "Armor" : "Armadura"} />
              <div className="card-parchment p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className={cn(
                    "font-heading text-sm",
                    character.armor.isMagical ? "text-magical" : "text-[var(--text-primary)]"
                  )}>
                    {localized(character.armor.name, locale)}
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge variant="neutral" size="sm">
                      {character.armor.save} | {character.armor.weight}
                    </Badge>
                    <CoinDisplay amount={character.armor.cost} size="sm" />
                  </div>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mb-1">
                  {localized(character.armor.baseEffect, locale)}
                </p>
                <p className="text-xs text-[var(--text-secondary)] italic mb-2">
                  {localized(character.armor.description, locale)}
                </p>
                {character.armor.abilities.map((ability, i) => (
                  <AbilityBlock key={i} ability={ability} locale={locale} />
                ))}
              </div>
            </>
          )}

          {/* Weapon Sets */}
          {character.weaponSets.map((set, setIdx) => {
            const hasWeapons = set.slot1 || set.slot2;
            if (!hasWeapons) return null;
            return (
              <div key={setIdx}>
                <SectionDivider
                  icon={Swords}
                  label={`${locale === "en" ? "Weapon Set" : "Set de Armas"} ${setIdx + 1}`}
                />
                {set.slot1 && <WeaponBlock weapon={set.slot1} locale={locale} />}
                {set.slot2 && <WeaponBlock weapon={set.slot2} locale={locale} />}
              </div>
            );
          })}

          {/* Magic Item */}
          {character.magicItem && (
            <>
              <SectionDivider icon={Sparkles} label={locale === "en" ? "Magic Item" : "Item Mágico"} />
              <div className="card-parchment p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-heading text-sm text-magical">
                    {localized(character.magicItem.name, locale)}
                  </span>
                  <CoinDisplay amount={character.magicItem.cost} size="sm" />
                </div>
                <p className="text-xs text-[var(--text-secondary)] italic mb-2">
                  {localized(character.magicItem.description, locale)}
                </p>
                {character.magicItem.abilities.map((ability, i) => (
                  <AbilityBlock key={i} ability={ability} locale={locale} />
                ))}
              </div>
            </>
          )}

          {/* Necklace */}
          {character.necklace && (
            <>
              <SectionDivider icon={CircleDot} label={locale === "en" ? "Necklace" : "Colar"} />
              <div className="card-parchment p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-heading text-sm text-[var(--accent-gold-light)]">
                    {localized(character.necklace.name, locale)}
                  </span>
                  <CoinDisplay amount={character.necklace.cost} size="sm" />
                </div>
                <p className="text-xs text-[var(--text-secondary)] italic mb-2">
                  {localized(character.necklace.description, locale)}
                </p>
                {character.necklace.abilities.map((ability, i) => (
                  <AbilityBlock key={i} ability={ability} locale={locale} />
                ))}
              </div>
            </>
          )}

          {/* Rings */}
          {character.rings.some(Boolean) && (
            <>
              <SectionDivider icon={Gem} label={locale === "en" ? "Rings" : "Anéis"} />
              {character.rings.map((ring, i) =>
                ring ? (
                  <div key={i} className="card-parchment p-3 mb-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-heading text-sm text-[var(--accent-gold-light)]">
                        {localized(ring.name, locale)}
                      </span>
                      <CoinDisplay amount={ring.cost} size="sm" />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] italic mb-2">
                      {localized(ring.description, locale)}
                    </p>
                    {ring.abilities.map((ability, ai) => (
                      <AbilityBlock key={ai} ability={ability} locale={locale} />
                    ))}
                  </div>
                ) : null
              )}
            </>
          )}

          {/* Consumables */}
          {character.consumables.length > 0 && (
            <>
              <SectionDivider icon={FlaskConical} label={locale === "en" ? "Consumables" : "Consumíveis"} />
              {character.consumables.map((consumable, i) => (
                <div key={i} className="card-parchment p-3 mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-heading text-sm text-[var(--accent-gold-light)]">
                      {localized(consumable.name, locale)}
                    </span>
                    <div className="flex items-center gap-2">
                      <Badge variant="neutral" size="sm">
                        {consumable.consumableType === "potion"
                          ? (locale === "en" ? "Potion" : "Poção")
                          : consumable.consumableType === "grenade"
                          ? (locale === "en" ? "Grenade" : "Granada")
                          : (locale === "en" ? "Scroll" : "Pergaminho")}
                      </Badge>
                      <CoinDisplay amount={consumable.cost} size="sm" />
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] italic mb-2">
                    {localized(consumable.description, locale)}
                  </p>
                  {consumable.abilities.map((ability, ai) => (
                    <AbilityBlock key={ai} ability={ability} locale={locale} />
                  ))}
                </div>
              ))}
            </>
          )}

          {/* Cost Breakdown */}
          <div className="ornament-divider my-3">
            <span className="font-heading text-xs text-[var(--accent-gold-dark)] uppercase tracking-wider">
              {locale === "en" ? "Cost Breakdown" : "Detalhamento de Custos"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1 text-xs">
            {costs.race > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{locale === "en" ? "Race" : "Raça"}</span>
                <CoinDisplay amount={costs.race} size="sm" />
              </div>
            )}
            {costs.elite > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Elite</span>
                <CoinDisplay amount={costs.elite} size="sm" />
              </div>
            )}
            {costs.armor > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{locale === "en" ? "Armor" : "Armadura"}</span>
                <CoinDisplay amount={costs.armor} size="sm" />
              </div>
            )}
            {costs.weapons > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{locale === "en" ? "Weapons" : "Armas"}</span>
                <CoinDisplay amount={costs.weapons} size="sm" />
              </div>
            )}
            {costs.magicItem > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{locale === "en" ? "Magic Item" : "Item Mágico"}</span>
                <CoinDisplay amount={costs.magicItem} size="sm" />
              </div>
            )}
            {costs.necklace > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{locale === "en" ? "Necklace" : "Colar"}</span>
                <CoinDisplay amount={costs.necklace} size="sm" />
              </div>
            )}
            {costs.rings > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{locale === "en" ? "Rings" : "Anéis"}</span>
                <CoinDisplay amount={costs.rings} size="sm" />
              </div>
            )}
            {costs.consumables > 0 && (
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{locale === "en" ? "Consumables" : "Consumíveis"}</span>
                <CoinDisplay amount={costs.consumables} size="sm" />
              </div>
            )}
          </div>
          <div className="flex justify-between mt-2 pt-2 border-t border-[var(--border-ornate)] font-heading text-sm">
            <span className="text-[var(--accent-gold-light)]">Total</span>
            <CoinDisplay amount={costs.total} size="md" />
          </div>
        </>
      )}
    </Card>
  );
}
