import type { Ring } from "@/types/game";

export const rings: Ring[] = [
  {
    id: "precision-ring",
    name: { ptBR: "Anel da Precisão", en: "Ring of Precision" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel que aprimora a precisão dos golpes do portador.",
      en: "A ring that enhances the precision of the bearer's strikes.",
    },
    abilities: [
      {
        name: { ptBR: "Precisão", en: "Precision" },
        description: {
          ptBR: "Repita 1 dado de ferimento falho por turno.",
          en: "Repeat 1 failed wound die per turn.",
        },
      },
    ],
  },
  {
    id: "stone-ring",
    name: { ptBR: "Anel da Pedra", en: "Ring of Stone" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel de pedra encantada que fortalece a resistência do portador.",
      en: "An enchanted stone ring that strengthens the bearer's resilience.",
    },
    abilities: [
      {
        name: { ptBR: "+1 Resistência", en: "+1 Resilience" },
        description: {
          ptBR: "O usuário ganha +1 de Resistência (R).",
          en: "The user gains +1 Resilience (R).",
        },
      },
    ],
  },
  {
    id: "swiftness-ring",
    name: { ptBR: "Anel da Rapidez", en: "Ring of Swiftness" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel que acelera a execução de habilidades.",
      en: "A ring that speeds up ability execution.",
    },
    abilities: [
      {
        name: { ptBR: "Rapidez", en: "Swiftness" },
        description: {
          ptBR: "Uma vez por turno, reduza o custo de uma habilidade em 1 PA.",
          en: "Once per turn, reduce an ability's cost by 1 A.P.",
        },
      },
    ],
  },
  {
    id: "avenger-ring",
    name: { ptBR: "Anel do Vingador", en: "Avenger's Ring" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel que canaliza a raiva do portador ao receber dano.",
      en: "A ring that channels the bearer's rage when taking damage.",
    },
    abilities: [
      {
        name: { ptBR: "Vingança", en: "Vengeance" },
        description: {
          ptBR: "Após receber dano, o próximo ataque ganha +1 para acertar.",
          en: "After taking damage, the next attack gains +1 to hit.",
        },
      },
    ],
  },
  {
    id: "dark-luck-ring",
    name: { ptBR: "Anel da Sorte Sombria", en: "Ring of Dark Luck" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel sombrio que transforma o azar em sorte moderada.",
      en: "A dark ring that transforms bad luck into moderate fortune.",
    },
    abilities: [
      {
        name: { ptBR: "Sorte Sombria", en: "Dark Luck" },
        description: {
          ptBR: "Uma vez por combate, mude um resultado de 1 para 3.",
          en: "Once per combat, change a result of 1 to 3.",
        },
      },
    ],
  },
  {
    id: "storm-ring",
    name: { ptBR: "Anel da Tempestade", en: "Ring of the Storm" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel que descarrega energia de tempestade em ataques críticos.",
      en: "A ring that discharges storm energy on critical attacks.",
    },
    abilities: [
      {
        name: { ptBR: "Descarga de Tempestade", en: "Storm Discharge" },
        description: {
          ptBR: "Ao rolar 6 em um ataque, o inimigo rola 1d6 → 1-3 perde 2 PA no próximo turno.",
          en: "On rolling 6 in an attack, the enemy rolls 1d6 → 1-3 loses 2 A.P. next turn.",
        },
      },
    ],
  },
  {
    id: "duelist-ring",
    name: { ptBR: "Anel do Duelista", en: "Duelist's Ring" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel que favorece o portador em duelos individuais.",
      en: "A ring that favors the bearer in one-on-one duels.",
    },
    abilities: [
      {
        name: { ptBR: "Foco do Duelista", en: "Duelist's Focus" },
        description: {
          ptBR: "Se houver apenas 1 inimigo dentro de 1\", pode repetir uma rolagem de defesa.",
          en: "If only 1 enemy is within 1\", you can repeat a defense roll.",
        },
      },
    ],
  },
  {
    id: "persistence-ring",
    name: { ptBR: "Anel da Persistência", en: "Ring of Persistence" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel que oferece uma última chance de sobrevivência.",
      en: "A ring that offers one last chance at survival.",
    },
    abilities: [
      {
        name: { ptBR: "Última Resistência", en: "Last Stand" },
        description: {
          ptBR: "Ao cair para 0 pontos de vida, role 1d6 → 6 permanece com 1 ponto de vida.",
          en: "When falling to 0 HP, roll 1d6 → 6 remain at 1 HP.",
        },
      },
    ],
  },
  {
    id: "poison-ring",
    name: { ptBR: "Anel do Veneno", en: "Ring of Poison" },
    cost: 25,
    category: "ring",
    description: {
      ptBR: "Um anel que aplica veneno em uma das armas do portador.",
      en: "A ring that applies poison to one of the bearer's weapons.",
    },
    abilities: [
      {
        name: { ptBR: "Veneno", en: "Poison" },
        description: {
          ptBR: "Ganhe veneno em uma de suas armas.",
          en: "Gain poison on one of your weapons.",
        },
      },
    ],
  },
];

export function getRingById(id: string): Ring | undefined {
  return rings.find((ring) => ring.id === id);
}
