import type { MagicItem } from "@/types/game";

export const magicItems: MagicItem[] = [
  {
    id: "talisman-of-salvation",
    name: { ptBR: "Talisman de Salvação", en: "Talisman of Salvation" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Um talismã místico que oferece proteção sobrenatural contra dano.",
      en: "A mystical talisman that offers supernatural protection against damage.",
    },
    abilities: [
      {
        name: { ptBR: "Proteção Mística 5+", en: "Mystic Ward 5+" },
        description: {
          ptBR: "Defesa mística — role 5+ para ignorar o dano recebido.",
          en: "Mystic defense — roll 5+ to ignore incoming damage.",
        },
      },
    ],
  },
  {
    id: "gloves-of-strength",
    name: { ptBR: "Luvas da Força", en: "Gloves of Strength" },
    cost: 40,
    category: "magic-item",
    description: {
      ptBR: "Luvas encantadas que aumentam a força bruta do usuário.",
      en: "Enchanted gloves that increase the user's raw strength.",
    },
    abilities: [
      {
        name: { ptBR: "+1 Força", en: "+1 Strength" },
        description: {
          ptBR: "O usuário ganha +1 de Força (F).",
          en: "The user gains +1 Strength (F).",
        },
      },
    ],
  },
  {
    id: "belt-of-resilience",
    name: { ptBR: "Cinto da Resistência", en: "Belt of Resilience" },
    cost: 40,
    category: "magic-item",
    description: {
      ptBR: "Um cinto encantado que fortalece a resistência do usuário.",
      en: "An enchanted belt that strengthens the user's resilience.",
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
    id: "winged-boots",
    name: { ptBR: "Botas Aladas", en: "Winged Boots" },
    cost: 40,
    category: "magic-item",
    description: {
      ptBR: "Botas mágicas que aumentam a velocidade de movimento do usuário.",
      en: "Magical boots that increase the user's movement speed.",
    },
    abilities: [
      {
        name: { ptBR: "+1 Movimento", en: "+1 Movement" },
        description: {
          ptBR: "O usuário ganha +1 de Movimento (M).",
          en: "The user gains +1 Movement (M).",
        },
      },
    ],
  },
  {
    id: "demonic-mask",
    name: { ptBR: "Máscara Demoníaca", en: "Demonic Mask" },
    cost: 45,
    category: "magic-item",
    description: {
      ptBR: "Uma máscara aterrorizante que concede a palavra-chave Medo ao usuário.",
      en: "A terrifying mask that grants the user the Fear keyword.",
    },
    abilities: [
      {
        name: { ptBR: "Medo", en: "Fear" },
        description: {
          ptBR: "O usuário ganha a palavra-chave Medo. Para investir em um modelo com Medo, o oponente deve passar em um teste de liderança. Se o modelo com Medo investir em alguém, o alvo faz um teste de liderança — se falhar, sofre -1 para acertar até o final do turno.",
          en: "The user gains the Fear keyword. To charge a model with Fear, the opponent must pass a leadership test. If the model with Fear charges someone, the target makes a leadership test — on failure, they get -1 to hit until end of turn.",
        },
      },
    ],
  },
  {
    id: "veteran-manual",
    name: { ptBR: "Manual de Veterano", en: "Veteran's Manual" },
    cost: 40,
    category: "magic-item",
    description: {
      ptBR: "Um manual de combate que aprimora a habilidade de luta do usuário.",
      en: "A combat manual that improves the user's fight skill.",
    },
    abilities: [
      {
        name: { ptBR: "+1 Habilidade de Luta", en: "+1 Fight Skill" },
        description: {
          ptBR: "O usuário ganha +1 de Habilidade de Luta (H.L).",
          en: "The user gains +1 Fight Skill (H.L).",
        },
      },
    ],
  },
  {
    id: "archer-manual",
    name: { ptBR: "Manual do Arqueiro", en: "Archer's Manual" },
    cost: 40,
    category: "magic-item",
    description: {
      ptBR: "Um manual de tiro que aprimora a habilidade de tiro do usuário.",
      en: "A shooting manual that improves the user's shoot skill.",
    },
    abilities: [
      {
        name: { ptBR: "+1 Habilidade de Tiro", en: "+1 Shoot Skill" },
        description: {
          ptBR: "O usuário ganha +1 de Habilidade de Tiro (H.T).",
          en: "The user gains +1 Shoot Skill (H.T).",
        },
      },
    ],
  },
  {
    id: "veteran-scars",
    name: { ptBR: "Cicatrizes do Veterano", en: "Veteran's Scars" },
    cost: 35,
    category: "magic-item",
    description: {
      ptBR: "Cicatrizes mágicas que aumentam a vitalidade do usuário.",
      en: "Magical scars that increase the user's hit points.",
    },
    abilities: [
      {
        name: { ptBR: "+1 Vida", en: "+1 Hit Points" },
        description: {
          ptBR: "O usuário ganha +1 de Vida (V).",
          en: "The user gains +1 Hit Points (V).",
        },
      },
    ],
  },
  {
    id: "laurels-of-victory",
    name: { ptBR: "Laurels de Vitória", en: "Laurels of Victory" },
    cost: 35,
    category: "magic-item",
    description: {
      ptBR: "Louros encantados que fortalecem a liderança do usuário.",
      en: "Enchanted laurels that strengthen the user's leadership.",
    },
    abilities: [
      {
        name: { ptBR: "+1 Liderança", en: "+1 Leadership" },
        description: {
          ptBR: "O usuário ganha +1 de Liderança (L.D).",
          en: "The user gains +1 Leadership (L.D).",
        },
      },
    ],
  },
  {
    id: "wolf-helm",
    name: { ptBR: "Elmo do Lobo", en: "Wolf Helm" },
    cost: 55,
    category: "magic-item",
    description: {
      ptBR: "Um elmo encantado que permite ao usuário invocar um lobo familiar.",
      en: "An enchanted helm that lets the user summon a wolf familiar.",
    },
    abilities: [
      {
        name: { ptBR: "Invocar Lobo", en: "Summon Wolf" },
        description: {
          ptBR: "Permite ao usuário invocar um lobo familiar para lutar ao seu lado.",
          en: "Lets the user summon a wolf familiar to fight alongside them.",
        },
      },
    ],
  },
  {
    id: "kangaroo-boots",
    name: { ptBR: "Botas de Canguru", en: "Kangaroo Boots" },
    cost: 40,
    category: "magic-item",
    description: {
      ptBR: "Botas encantadas que permitem pulos poderosos e protegem contra dano de queda.",
      en: "Enchanted boots that allow powerful jumps and protect against fall damage.",
    },
    abilities: [
      {
        name: { ptBR: "Salto Aprimorado", en: "Enhanced Jump" },
        description: {
          ptBR: "O usuário pode pular com +2\" de bônus e nega dano de queda.",
          en: "The user can jump with a +2\" bonus and negates fall damage.",
        },
      },
    ],
  },
  {
    id: "fireball-glove",
    name: { ptBR: "Luva da Bola de Fogo", en: "Fireball Glove" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Uma luva encantada que permite ao usuário lançar bolas de fogo.",
      en: "An enchanted glove that lets the user cast fireballs.",
    },
    abilities: [
      {
        name: { ptBR: "Bola de Fogo", en: "Fireball" },
        description: {
          ptBR: "Permite ao usuário usar a habilidade bola de fogo no nível de poder 1.",
          en: "Lets the user use the fireball ability at power level 1.",
        },
      },
    ],
  },
  {
    id: "arcane-hourglass",
    name: { ptBR: "Ampulheta Arcana", en: "Arcane Hourglass" },
    cost: 60,
    category: "magic-item",
    description: {
      ptBR: "Uma ampulheta mística que manipula o tempo, permitindo repetir rolagens de dados.",
      en: "A mystical hourglass that manipulates time, allowing dice rerolls.",
    },
    abilities: [
      {
        name: { ptBR: "Manipulação Temporal", en: "Time Manipulation" },
        description: {
          ptBR: "Uma vez por turno, repita qualquer rolagem de dados.",
          en: "Once per turn, repeat any dice roll.",
        },
      },
    ],
  },
  {
    id: "hunter-totem",
    name: { ptBR: "Totem do Caçador", en: "Hunter's Totem" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Um totem que permite ao caçador se reposicionar após causar dano.",
      en: "A totem that allows the hunter to reposition after dealing damage.",
    },
    abilities: [
      {
        name: { ptBR: "Reposicionamento do Caçador", en: "Hunter's Reposition" },
        description: {
          ptBR: "Após causar dano, gaste 2 PA para se mover 2\" imediatamente. Esse movimento não provoca ataque de oportunidade.",
          en: "After dealing damage, spend 2 A.P. to move 2\" immediately. This movement does not trigger opportunity attacks.",
        },
        paCost: 2,
      },
    ],
  },
  {
    id: "intimidation-idol",
    name: { ptBR: "Ídolo da Intimidação", en: "Intimidation Idol" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Um ídolo que intimida inimigos próximos, aumentando o custo de suas habilidades ofensivas.",
      en: "An idol that intimidates nearby enemies, increasing the cost of their offensive abilities.",
    },
    abilities: [
      {
        name: { ptBR: "Aura de Intimidação", en: "Intimidation Aura" },
        description: {
          ptBR: "Inimigos dentro de 3\" devem gastar +1 PA para usar habilidades ofensivas.",
          en: "Enemies within 3\" must spend +1 A.P. to use offensive abilities.",
        },
      },
    ],
  },
  {
    id: "orb-of-confusion",
    name: { ptBR: "Orbe da Confusão", en: "Orb of Confusion" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Um orbe místico que confunde os inimigos, podendo fazê-los perder pontos de ação.",
      en: "A mystical orb that confuses enemies, potentially causing them to lose action points.",
    },
    abilities: [
      {
        name: { ptBR: "Confusão", en: "Confusion" },
        description: {
          ptBR: "Uma vez por combate, escolha um inimigo dentro de 4\" → role 1d6: 1-3 ele perde 2 PA neste turno.",
          en: "Once per combat, choose an enemy within 4\" → roll 1d6: 1-3 they lose 2 A.P. this turn.",
        },
      },
    ],
  },
  {
    id: "return-stone",
    name: { ptBR: "Pedra do Retorno", en: "Return Stone" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Uma pedra mágica que teleporta o usuário ao receber dano.",
      en: "A magical stone that teleports the user when taking damage.",
    },
    abilities: [
      {
        name: { ptBR: "Teleporte Reativo", en: "Reactive Teleport" },
        description: {
          ptBR: "Uma vez por combate, ao receber dano, teleporte-se 2\" em qualquer direção.",
          en: "Once per combat, when taking damage, teleport 2\" in any direction.",
        },
      },
    ],
  },
  {
    id: "martyr-reliquary",
    name: { ptBR: "Relicário do Mártir", en: "Martyr's Reliquary" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Um relicário sagrado que canaliza a energia dos aliados caídos.",
      en: "A sacred reliquary that channels the energy of fallen allies.",
    },
    abilities: [
      {
        name: { ptBR: "Vingança do Mártir", en: "Martyr's Vengeance" },
        description: {
          ptBR: "Quando um aliado morrer dentro de 3\", ganhe +2 PA no próximo turno.",
          en: "When an ally dies within 3\", gain +2 A.P. next turn.",
        },
      },
    ],
  },
  {
    id: "hunting-totem",
    name: { ptBR: "Totem da Caçada", en: "Hunting Totem" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Um totem que marca inimigos feridos, permitindo ataques mais precisos contra eles.",
      en: "A totem that marks wounded enemies, allowing more precise attacks against them.",
    },
    abilities: [
      {
        name: { ptBR: "Marca da Caçada", en: "Hunting Mark" },
        description: {
          ptBR: "Após ferir um inimigo, marque-o. Contra o alvo marcado, você pode repetir um dado de ataque por turno (corpo a corpo ou à distância).",
          en: "After wounding an enemy, mark them. Against the marked target, you can repeat one attack die per turn (melee or ranged).",
        },
      },
    ],
  },
  {
    id: "gladiator-banner",
    name: { ptBR: "Bandeira do Gladiador", en: "Gladiator's Banner" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Uma bandeira inspiradora que permite aliados próximos repetir testes de moral.",
      en: "An inspiring banner that allows nearby allies to repeat morale tests.",
    },
    abilities: [
      {
        name: { ptBR: "Inspiração do Gladiador", en: "Gladiator's Inspiration" },
        description: {
          ptBR: "Aliados dentro de 3\" podem repetir testes de moral.",
          en: "Allies within 3\" can repeat morale tests.",
        },
      },
    ],
  },
  {
    id: "destiny-relic",
    name: { ptBR: "Relíquia do Destino", en: "Destiny Relic" },
    cost: 50,
    category: "magic-item",
    description: {
      ptBR: "Uma relíquia que permite alterar o destino, mudando o resultado de um dado.",
      en: "A relic that allows altering fate, changing a die result.",
    },
    abilities: [
      {
        name: { ptBR: "Alterar Destino", en: "Alter Fate" },
        description: {
          ptBR: "Uma vez por combate, mude o resultado de um dado para 4.",
          en: "Once per combat, change a die result to 4.",
        },
      },
    ],
  },
];

export function getMagicItemById(id: string): MagicItem | undefined {
  return magicItems.find((item) => item.id === id);
}
