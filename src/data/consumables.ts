import type { Consumable } from "@/types/game";

export const consumables: Consumable[] = [
  // ============================================
  // POTIONS, TONICS, AND FLASKS
  // ============================================

  // 1) Poção do Fôlego de Guerra
  {
    id: "potion-war-breath",
    name: { ptBR: "Poção do Fôlego de Guerra", en: "War Breath Potion" },
    cost: 10,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Recupere 2 PA imediatamente. Custa 0 PA, mas só pode ser usada uma vez por turno.",
      en: "Recover 2 AP immediately. Costs 0 AP but can only be used once per turn.",
    },
    abilities: [
      {
        name: { ptBR: "Fôlego de Guerra", en: "War Breath" },
        description: {
          ptBR: "Recupere 2 PA imediatamente. Custa 0(PA), mas só pode ser usada uma vez por turno.",
          en: "Recover 2 AP immediately. Costs 0 A.P. but can only be used once per turn.",
        },
        paCost: 0,
      },
    ],
  },

  // 2) Tônico da Fúria
  {
    id: "tonic-fury",
    name: { ptBR: "Tônico da Fúria", en: "Fury Tonic" },
    cost: 10,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Por 1 turno, ataques recebem +1 de força, mas sofre -1 de defesa.",
      en: "For 1 turn, attacks gain +1 strength, but suffer -1 defense.",
    },
    abilities: [
      {
        name: { ptBR: "Fúria Momentânea", en: "Momentary Fury" },
        description: {
          ptBR: "Por 1 turno, ataques recebem +1 de força, mas sofre -1 de defesa. Custa 3(PA).",
          en: "For 1 turn, attacks gain +1 strength, but suffer -1 defense. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 3) Elixir da Cura Rápida
  {
    id: "elixir-quick-heal",
    name: { ptBR: "Elixir da Cura Rápida", en: "Quick Heal Elixir" },
    cost: 15,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Recupere 1d3 HP imediatamente.",
      en: "Recover 1d3 HP immediately.",
    },
    abilities: [
      {
        name: { ptBR: "Cura Rápida", en: "Quick Heal" },
        description: {
          ptBR: "Recupere 1d3 HP imediatamente. Custa 3(PA).",
          en: "Recover 1d3 HP immediately. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 4) Poção da Agilidade
  {
    id: "potion-agility",
    name: { ptBR: "Poção da Agilidade", en: "Agility Potion" },
    cost: 10,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Ganhe +2\" de movimento neste turno.",
      en: "Gain +2\" movement this turn.",
    },
    abilities: [
      {
        name: { ptBR: "Surto de Agilidade", en: "Agility Surge" },
        description: {
          ptBR: "Ganhe +2\" de movimento neste turno. Custa 3(PA).",
          en: "Gain +2\" movement this turn. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 5) Elixir do Ferro
  {
    id: "elixir-iron",
    name: { ptBR: "Elixir do Ferro", en: "Iron Elixir" },
    cost: 15,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Por 1 turno, reduza todo dano recebido em 1 (mínimo 1).",
      en: "For 1 turn, reduce all damage taken by 1 (minimum 1).",
    },
    abilities: [
      {
        name: { ptBR: "Pele de Ferro", en: "Iron Skin" },
        description: {
          ptBR: "Por 1 turno, reduza todo dano recebido em 1 (mínimo 1). Custa 3(PA).",
          en: "For 1 turn, reduce all damage taken by 1 (minimum 1). Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 6) Essência da Precisão
  {
    id: "essence-precision",
    name: { ptBR: "Essência da Precisão", en: "Precision Essence" },
    cost: 10,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "O próximo ataque pode repetir um dado de ataque.",
      en: "Next attack can repeat an attack die.",
    },
    abilities: [
      {
        name: { ptBR: "Foco Preciso", en: "Precise Focus" },
        description: {
          ptBR: "O próximo ataque pode repetir um dado de ataque. Custa 3(PA).",
          en: "Next attack can repeat an attack die. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 7) Pó do Caçador
  {
    id: "hunter-dust",
    name: { ptBR: "Pó do Caçador", en: "Hunter's Dust" },
    cost: 10,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Marque um inimigo a até 6\"; ataques contra ele recebem +1 de crítico até o final do turno.",
      en: "Mark an enemy within 6\"; attacks against them gain +1 critical until end of turn.",
    },
    abilities: [
      {
        name: { ptBR: "Marca do Caçador", en: "Hunter's Mark" },
        description: {
          ptBR: "Marque um inimigo a até 6\"; ataques contra ele recebem +1 de crítico até o final do turno. Custa 3(PA).",
          en: "Mark an enemy within 6\"; attacks against them gain +1 critical until end of turn. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 8) Tônico da Persistência
  {
    id: "tonic-persistence",
    name: { ptBR: "Tônico da Persistência", en: "Persistence Tonic" },
    cost: 10,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Ao cair para 0 HP neste turno, role 1d6 → 5+ permanece com 1 HP. Dura até a próxima ativação.",
      en: "When falling to 0 HP this turn, roll 1d6 → 5+ remain at 1 HP. Lasts until next activation.",
    },
    abilities: [
      {
        name: { ptBR: "Persistência", en: "Persistence" },
        description: {
          ptBR: "Ao cair para 0 HP neste turno, role 1d6 → 5+ permanece com 1 HP. Dura até a próxima ativação. Custa 3(PA).",
          en: "When falling to 0 HP this turn, roll 1d6 → 5+ remain at 1 HP. Lasts until next activation. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 9) Kit de Primeiros Socorros
  {
    id: "first-aid-kit",
    name: { ptBR: "Kit de Primeiros Socorros", en: "First Aid Kit" },
    cost: 15,
    category: "consumable",
    consumableType: "potion",
    description: {
      ptBR: "Remova sangramento, fogo ou veneno de si ou de um modelo a até 1\". Também remove atordoamento ou queda.",
      en: "Remove bleed, fire, or poison from self or a model within 1\". Also removes stun or knockdown.",
    },
    abilities: [
      {
        name: { ptBR: "Primeiros Socorros", en: "First Aid" },
        description: {
          ptBR: "Remova sangramento, fogo ou veneno de si ou de um modelo a até 1\". Também remove atordoamento ou queda. Custa 3(PA).",
          en: "Remove bleed, fire, or poison from self or a model within 1\". Also removes stun or knockdown. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // ============================================
  // GRENADES AND BOMBS
  // ============================================

  // 10) Bomba de Fumaça
  {
    id: "smoke-bomb",
    name: { ptBR: "Bomba de Fumaça", en: "Smoke Bomb" },
    cost: 20,
    category: "consumable",
    consumableType: "grenade",
    description: {
      ptBR: "Arremesse a 2xF\"; crie uma nuvem de 2\" que bloqueia linha de visão até o próximo turno.",
      en: "Throw 2xS\"; create a 2\" cloud that blocks line of sight until next turn.",
    },
    abilities: [
      {
        name: { ptBR: "Cortina de Fumaça", en: "Smoke Screen" },
        description: {
          ptBR: "Arremesse a 2xF\"; crie uma nuvem de 2\" que bloqueia linha de visão até o próximo turno. Custa 3(PA).",
          en: "Throw 2xS\"; create a 2\" cloud that blocks line of sight until next turn. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 11) Granada de Estilhaço
  {
    id: "frag-grenade",
    name: { ptBR: "Granada de Estilhaço", en: "Frag Grenade" },
    cost: 20,
    category: "consumable",
    consumableType: "grenade",
    description: {
      ptBR: "Arremesse a 2xF\"; todos os inimigos a até 3\" do impacto sofrem 1 de dano. Feita com Força 5, -2P, 1 de dano.",
      en: "Throw 2xS\"; all enemies within 3\" of impact suffer 1 damage. Made with Strength 5, -2P, 1 damage.",
    },
    abilities: [
      {
        name: { ptBR: "Explosão de Estilhaços", en: "Shrapnel Blast" },
        description: {
          ptBR: "Arremesse a 2xF\"; todos os inimigos a até 3\" do impacto sofrem 1 de dano. Feita com Força 5, -2P, 1 de dano. Custa 3(PA).",
          en: "Throw 2xS\"; all enemies within 3\" of impact suffer 1 damage. Made with Strength 5, -2P, 1 damage. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 12) Granada de Atordoamento
  {
    id: "stun-grenade",
    name: { ptBR: "Granada de Atordoamento", en: "Stun Grenade" },
    cost: 20,
    category: "consumable",
    consumableType: "grenade",
    description: {
      ptBR: "Arremesse a 2xF\"; inimigos a até 2\" rolam 1d6 → 1-3 ficam atordoados até o próximo turno.",
      en: "Throw 2xS\"; enemies within 2\" roll 1d6 → 1-3 stunned until next turn.",
    },
    abilities: [
      {
        name: { ptBR: "Atordoamento em Área", en: "Area Stun" },
        description: {
          ptBR: "Arremesse a 2xF\"; inimigos a até 2\" rolam 1d6 → 1-3 ficam atordoados até o próximo turno. Custa 3(PA).",
          en: "Throw 2xS\"; enemies within 2\" roll 1d6 → 1-3 stunned until next turn. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 13) Frasco de Ácido
  {
    id: "acid-flask",
    name: { ptBR: "Frasco de Ácido", en: "Acid Flask" },
    cost: 20,
    category: "consumable",
    consumableType: "grenade",
    description: {
      ptBR: "Arremesse a 2xF\"; o alvo sofre 1 de dano e -1 de armadura até o final da batalha.",
      en: "Throw 2xS\"; target suffers 1 damage and -1 armor until end of battle.",
    },
    abilities: [
      {
        name: { ptBR: "Banho Ácido", en: "Acid Splash" },
        description: {
          ptBR: "Arremesse a 2xF\"; o alvo sofre 1 de dano e -1 de armadura até o final da batalha. Custa 3(PA).",
          en: "Throw 2xS\"; target suffers 1 damage and -1 armor until end of battle. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 14) Ampola de Choque
  {
    id: "shock-ampule",
    name: { ptBR: "Ampola de Choque", en: "Shock Ampule" },
    cost: 20,
    category: "consumable",
    consumableType: "grenade",
    description: {
      ptBR: "Arremesse a 2xF\"; todos os alvos a até 4\" ficam atordoados até o final de suas próximas ativações.",
      en: "Throw 2xS\"; all targets within 4\" are stunned until end of their next activations.",
    },
    abilities: [
      {
        name: { ptBR: "Descarga Elétrica", en: "Electric Discharge" },
        description: {
          ptBR: "Arremesse a 2xF\"; todos os alvos a até 4\" ficam atordoados até o final de suas próximas ativações. Custa 3(PA).",
          en: "Throw 2xS\"; all targets within 4\" are stunned until end of their next activations. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // ============================================
  // MAGIC SCROLLS
  // ============================================

  // 15) Pergaminho do Vento
  {
    id: "scroll-wind",
    name: { ptBR: "Pergaminho do Vento", en: "Wind Scroll" },
    cost: 25,
    category: "consumable",
    consumableType: "scroll",
    description: {
      ptBR: "Mova 3\" imediatamente, ignorando ataques de oportunidade.",
      en: "Move 3\" immediately, ignoring opportunity attacks.",
    },
    abilities: [
      {
        name: { ptBR: "Rajada de Vento", en: "Wind Gust" },
        description: {
          ptBR: "Mova 3\" imediatamente, ignorando ataques de oportunidade. Custa 3(PA).",
          en: "Move 3\" immediately, ignoring opportunity attacks. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 16) Pergaminho da Chama
  {
    id: "scroll-flame",
    name: { ptBR: "Pergaminho da Chama", en: "Flame Scroll" },
    cost: 25,
    category: "consumable",
    consumableType: "scroll",
    description: {
      ptBR: "Escolha um inimigo a até 5\"; ele sofre 1 de dano e começa a queimar (1 de dano no próximo turno).",
      en: "Choose an enemy within 5\"; they suffer 1 damage and start burning (1 damage next turn).",
    },
    abilities: [
      {
        name: { ptBR: "Chama Arcana", en: "Arcane Flame" },
        description: {
          ptBR: "Escolha um inimigo a até 5\"; ele sofre 1 de dano e começa a queimar (1 de dano no próximo turno). Custa 3(PA).",
          en: "Choose an enemy within 5\"; they suffer 1 damage and start burning (1 damage next turn). Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 17) Pergaminho da Confusão
  {
    id: "scroll-confusion",
    name: { ptBR: "Pergaminho da Confusão", en: "Confusion Scroll" },
    cost: 25,
    category: "consumable",
    consumableType: "scroll",
    description: {
      ptBR: "Inimigo a até 4\" rola 1d6 → 1-3 perde 2 PA neste turno.",
      en: "Enemy within 4\" rolls 1d6 → 1-3 loses 2 AP this turn.",
    },
    abilities: [
      {
        name: { ptBR: "Onda de Confusão", en: "Confusion Wave" },
        description: {
          ptBR: "Inimigo a até 4\" rola 1d6 → 1-3 perde 2 PA neste turno. Custa 3(PA).",
          en: "Enemy within 4\" rolls 1d6 → 1-3 loses 2 AP this turn. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 18) Pergaminho de Proteção
  {
    id: "scroll-protection",
    name: { ptBR: "Pergaminho de Proteção", en: "Protection Scroll" },
    cost: 25,
    category: "consumable",
    consumableType: "scroll",
    description: {
      ptBR: "Ganhe +1R até o início do próximo turno.",
      en: "Gain +1R until start of next turn.",
    },
    abilities: [
      {
        name: { ptBR: "Barreira Arcana", en: "Arcane Barrier" },
        description: {
          ptBR: "Ganhe +1R até o início do próximo turno. Custa 3(PA).",
          en: "Gain +1R until start of next turn. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 19) Pergaminho do Relâmpago
  {
    id: "scroll-lightning",
    name: { ptBR: "Pergaminho do Relâmpago", en: "Lightning Scroll" },
    cost: 25,
    category: "consumable",
    consumableType: "scroll",
    description: {
      ptBR: "Inimigo a até 6\" sofre 1 de dano; outro inimigo a até 3\" dele também sofre 1 de dano.",
      en: "Enemy within 6\" suffers 1 damage; another enemy within 3\" of them also suffers 1 damage.",
    },
    abilities: [
      {
        name: { ptBR: "Raio em Cadeia", en: "Chain Lightning" },
        description: {
          ptBR: "Inimigo a até 6\" sofre 1 de dano; outro inimigo a até 3\" dele também sofre 1 de dano. Custa 3(PA).",
          en: "Enemy within 6\" suffers 1 damage; another enemy within 3\" of them also suffers 1 damage. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },
];

export function getConsumableById(id: string): Consumable | undefined {
  return consumables.find((c) => c.id === id);
}
