import type { Race } from "@/types/game";

export const races: Race[] = [
  {
    id: "human",
    name: { ptBR: "Humano", en: "Human" },
    cost: 40,
    stats: { M: 6, HL: 3, HT: 3, F: 3, R: 3, V: 4, LD: 6 },
    baseSize: "25mm e 32mm",
    racialAbility: {
      name: { ptBR: "Determinação", en: "Determination" },
      description: {
        ptBR: "Quando esse personagem chega a 0 pontos de vida, faça um teste de liderança, se ele passar o teste ele ganha um ponto de vida novamente. Cada vez que fizer isso novamente role com -1 no resultado final.",
        en: "When this character reaches 0 hit points, make a leadership test. If passed, the character regains 1 hit point. Each subsequent use applies a cumulative -1 penalty to the roll.",
      },
    },
    eliteUpgradeCost: 65,
    eliteHpBonus: 3,
    accentColor: "#c9a84c",
  },
  {
    id: "dwarf",
    name: { ptBR: "Anão", en: "Dwarf" },
    cost: 45,
    stats: { M: 4, HL: 3, HT: 3, F: 3, R: 4, V: 4, LD: 7 },
    baseSize: "25mm e 32mm",
    racialAbility: {
      name: { ptBR: "Inabalável", en: "Immovable" },
      description: {
        ptBR: "Se o anão não se mover durante seu turno, ele ganha +1 de armadura durante aquele turno. Chegando ao máximo de 2+ de armadura total.",
        en: "If the dwarf does not move during its turn, it gains +1 armor for that turn. Up to a maximum of 2+ total armor.",
      },
    },
    eliteUpgradeCost: 65,
    eliteHpBonus: 3,
    accentColor: "#8b6914",
  },
  {
    id: "orc",
    name: { ptBR: "Orc", en: "Orc" },
    cost: 45,
    stats: { M: 6, HL: 3, HT: 3, F: 4, R: 3, V: 4, LD: 5 },
    baseSize: "25mm e 32mm",
    racialAbility: {
      name: { ptBR: "Fúria Berserker", en: "Berserker Fury" },
      description: {
        ptBR: "O personagem gatilha essa habilidade quando mata um oponente, ele imediatamente ganha 4(P.A). Ocorre uma vez por ativação.",
        en: "This ability triggers when the character kills an opponent — they immediately gain 4 Action Points. Occurs once per activation.",
      },
    },
    eliteUpgradeCost: 65,
    eliteHpBonus: 3,
    accentColor: "#4a8b2a",
  },
  {
    id: "elf",
    name: { ptBR: "Elfo", en: "Elf" },
    cost: 45,
    stats: { M: 7, HL: 3, HT: 4, F: 3, R: 2, V: 4, LD: 6 },
    baseSize: "25mm e 32mm",
    racialAbility: {
      name: { ptBR: "Canibalismo", en: "Cannibalism" },
      description: {
        ptBR: "O personagem pode consumir um cadáver e recuperar d3 pontos de vida e +1 de liderança até o final do turno. Pode ser feita uma vez por turno somente. Quando um personagem morrer, coloque um marcador no local de sua morte, ao entrar em contato pelo menos a 1 polegada desse marcador, você pode usar essa habilidade. Pode usar com amigos ou inimigos. Pode ser usada mesmo em combate. Custo: 4(P.A)",
        en: "The character can consume a corpse to recover d3 hit points and gain +1 leadership until end of turn. Can be used once per turn only. When a character dies, place a marker at their death location. When within 1 inch of that marker, you may use this ability. Works on allies or enemies. Can be used in combat. Cost: 4 A.P.",
      },
      paCost: 4,
    },
    eliteUpgradeCost: 65,
    eliteHpBonus: 3,
    accentColor: "#6b4cdb",
  },
  {
    id: "ogre",
    name: { ptBR: "Ogro", en: "Ogre" },
    cost: 160,
    stats: { M: 6, HL: 3, HT: 2, F: 4, R: 4, V: 7, LD: 6 },
    baseSize: "40mm",
    racialAbility: {
      name: { ptBR: "Medo", en: "Fear" },
      description: {
        ptBR: "Para investir em algum modelo que tem essa palavra chave faça um teste de liderança para ver se pode. Se um modelo com essa palavra chave investir em alguém, o outro faz um teste de liderança, se falhar ele fica com -1 para te acertar até o final deste turno. Se investir em diversos modelos todos fazem o teste. Se algum modelo também tiver medo, esses efeitos não se aplicam.",
        en: "To charge a model with this keyword, make a leadership test. If a model with Fear charges someone, the target makes a leadership test — on failure, they get -1 to hit until end of turn. If charging multiple models, all must test. Models that also have Fear are immune to these effects.",
      },
    },
    specialTraits: [
      {
        name: { ptBR: "Imenso", en: "Immense" },
        description: {
          ptBR: "Pode usar uma arma de 2 mãos como de uma mão só.",
          en: "Can wield a two-handed weapon as one-handed.",
        },
      },
      {
        name: { ptBR: "Avalanche", en: "Avalanche" },
        description: {
          ptBR: "Quando um ogro termina sua investida ele causa dano de impacto a todos modelos inimigos em contato com a base dele. Faça um ataque que acerta automaticamente os inimigos usando a força do usuário e -1 de penetração. Esse ataque causa 1 ponto de dano. Isso não custa P.A e só acontece uma vez por turno.",
          en: "When an ogre finishes a charge, it deals impact damage to all enemy models in base contact. Make an auto-hitting attack using the user's strength with -1 penetration. This attack deals 1 damage. Costs no A.P. and occurs once per turn.",
        },
      },
      {
        name: { ptBR: "Pesado", en: "Heavy" },
        description: {
          ptBR: "Escala e pula com penalidade de 1 polegada.",
          en: "Climbs and jumps with a 1-inch penalty.",
        },
      },
    ],
    eliteUpgradeCost: 65,
    eliteHpBonus: 3,
    accentColor: "#8b4a2a",
  },
  {
    id: "goblin",
    name: { ptBR: "Goblin", en: "Goblin" },
    cost: 15,
    stats: { M: 6, HL: 2, HT: 2, F: 2, R: 3, V: 3, LD: 5 },
    baseSize: "25mm e 32mm",
    racialAbility: {
      name: { ptBR: "Horda", en: "Horde" },
      description: {
        ptBR: "Força em números, se um goblin estiver dentro de 2'' de outro goblin ele ganha +1 de liderança e +1 para acertar o alvo.",
        en: "Strength in numbers — if a goblin is within 2 inches of another goblin, it gains +1 leadership and +1 to hit.",
      },
    },
    eliteUpgradeCost: 65,
    eliteHpBonus: 3,
    accentColor: "#2a8b4a",
  },
];

export function getRaceById(id: string): Race | undefined {
  return races.find((r) => r.id === id);
}
