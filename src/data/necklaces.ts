import type { Necklace } from "@/types/game";

export const necklaces: Necklace[] = [
  {
    id: "fury-pendant",
    name: { ptBR: "Pingente da Fúria", en: "Fury Pendant" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um pingente que canaliza fúria quando o usuário está gravemente ferido.",
      en: "A pendant that channels fury when the user is badly wounded.",
    },
    abilities: [
      {
        name: { ptBR: "Fúria Desesperada", en: "Desperate Fury" },
        description: {
          ptBR: "Abaixo de 50% de vida, ganhe +1 de Força.",
          en: "Below 50% HP, gain +1 Strength.",
        },
      },
    ],
  },
  {
    id: "luck-talisman",
    name: { ptBR: "Talismã da Sorte", en: "Luck Talisman" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um talismã que concede uma segunda chance em um momento crítico.",
      en: "A talisman that grants a second chance at a critical moment.",
    },
    abilities: [
      {
        name: { ptBR: "Sorte", en: "Luck" },
        description: {
          ptBR: "Uma vez por batalha, repita um teste falho.",
          en: "Once per battle, repeat a failed test.",
        },
      },
    ],
  },
  {
    id: "hunter-eye",
    name: { ptBR: "Olho do Caçador", en: "Hunter's Eye" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um amuleto em forma de olho que permite ao atirador ignorar cobertura.",
      en: "An eye-shaped amulet that allows the shooter to ignore cover.",
    },
    abilities: [
      {
        name: { ptBR: "Visão Penetrante", en: "Piercing Sight" },
        description: {
          ptBR: "Tiros ignoram cobertura.",
          en: "Shots ignore cover.",
        },
      },
    ],
  },
  {
    id: "executioner-mask",
    name: { ptBR: "Máscara do Carrasco", en: "Executioner's Mask" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Uma máscara que fortalece ataques contra inimigos enfraquecidos.",
      en: "A mask that strengthens attacks against weakened enemies.",
    },
    abilities: [
      {
        name: { ptBR: "Golpe do Carrasco", en: "Executioner's Strike" },
        description: {
          ptBR: "Ataques contra inimigos abaixo de 50% de vida ganham +1 de Força.",
          en: "Attacks against enemies below 50% HP gain +1 Strength.",
        },
      },
    ],
  },
  {
    id: "bone-necklace",
    name: { ptBR: "Colar de Ossos", en: "Bone Necklace" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um colar primitivo que permite drenar a força vital dos inimigos derrotados.",
      en: "A primitive necklace that allows draining life force from defeated enemies.",
    },
    abilities: [
      {
        name: { ptBR: "Drenar Vida", en: "Drain Life" },
        description: {
          ptBR: "Após matar um inimigo, role 1d6 → 5+ recupere 1d3 pontos de vida.",
          en: "After killing an enemy, roll 1d6 → 5+ recover 1d3 HP.",
        },
      },
    ],
  },
  {
    id: "echo-amulet",
    name: { ptBR: "Amuleto do Eco", en: "Echo Amulet" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um amuleto que ecoa a energia mágica, podendo devolver pontos de ação gastos.",
      en: "An amulet that echoes magical energy, potentially refunding spent action points.",
    },
    abilities: [
      {
        name: { ptBR: "Eco Arcano", en: "Arcane Echo" },
        description: {
          ptBR: "Uma vez por turno, após usar uma habilidade, role 1d6 → 6 recupera o PA gasto.",
          en: "Once per turn, after using an ability, roll 1d6 → 6 recovers the A.P. spent.",
        },
      },
    ],
  },
  {
    id: "sacrifice-medallion",
    name: { ptBR: "Medalhão do Sacrifício", en: "Sacrifice Medallion" },
    cost: 35,
    category: "necklace",
    description: {
      ptBR: "Um medalhão sagrado que permite ao portador se sacrificar para salvar um aliado.",
      en: "A sacred medallion that allows the bearer to sacrifice themselves to save an ally.",
    },
    abilities: [
      {
        name: { ptBR: "Sacrifício", en: "Sacrifice" },
        description: {
          ptBR: "Se um aliado dentro de 2\" receber dano fatal, você pode permanecer com 1 ponto de vida no lugar dele.",
          en: "If an ally within 2\" takes fatal damage, you can remain at 1 HP in their place.",
        },
      },
    ],
  },
  {
    id: "executioner-talisman",
    name: { ptBR: "Talismã do Carrasco", en: "Executioner's Talisman" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um talismã sombrio que enfraquece inimigos à beira da morte.",
      en: "A dark talisman that weakens enemies on the brink of death.",
    },
    abilities: [
      {
        name: { ptBR: "Sentença de Morte", en: "Death Sentence" },
        description: {
          ptBR: "Quando um inimigo dentro de 2\" tiver 2 pontos de vida ou menos, ele sofre -1R contra você.",
          en: "When an enemy within 2\" has 2 HP or less, they suffer -1R against you.",
        },
      },
    ],
  },
  {
    id: "wind-necklace",
    name: { ptBR: "Colar do Vento", en: "Wind Necklace" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um colar que canaliza o poder do vento para aumentar a velocidade.",
      en: "A necklace that channels the power of the wind to increase speed.",
    },
    abilities: [
      {
        name: { ptBR: "Rajada de Vento", en: "Wind Gust" },
        description: {
          ptBR: "Uma vez por turno, ganhe +2 de movimento.",
          en: "Once per turn, gain +2 movement.",
        },
      },
    ],
  },
  {
    id: "persistence-amulet",
    name: { ptBR: "Amuleto da Persistência", en: "Persistence Amulet" },
    cost: 35,
    category: "necklace",
    description: {
      ptBR: "Um amuleto que recompensa defesas perfeitas com recuperação de vida.",
      en: "An amulet that rewards perfect defenses with health recovery.",
    },
    abilities: [
      {
        name: { ptBR: "Defesa Restauradora", en: "Restorative Defense" },
        description: {
          ptBR: "Ao defender com resultado 6, recupere 1 ponto de vida.",
          en: "When defending with a roll of 6, recover 1 hit point.",
        },
      },
    ],
  },
  {
    id: "arena-necklace",
    name: { ptBR: "Colar da Arena", en: "Arena Necklace" },
    cost: 30,
    category: "necklace",
    description: {
      ptBR: "Um colar que espalha terror entre os inimigos ao derrotar um oponente.",
      en: "A necklace that spreads terror among enemies when defeating an opponent.",
    },
    abilities: [
      {
        name: { ptBR: "Terror da Arena", en: "Arena Terror" },
        description: {
          ptBR: "Ao derrotar um inimigo, inimigos dentro de 3\" rolam 1d6 → 1-3 sofrem -1 de liderança até o final do turno.",
          en: "When defeating an enemy, enemies within 3\" roll 1d6 → 1-3 suffer -1 leadership until end of turn.",
        },
      },
    ],
  },
];

export function getNecklaceById(id: string): Necklace | undefined {
  return necklaces.find((necklace) => necklace.id === id);
}
