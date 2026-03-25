import type { Armor } from "@/types/game";

export const armors: Armor[] = [
  // ============================================
  // BASIC ARMORS
  // ============================================

  // 1) Armadura Leve
  {
    id: "armor-light",
    name: { ptBR: "Armadura Leve", en: "Light Armor" },
    cost: 15,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: false,
    description: {
      ptBR: "Uma armadura leve que oferece proteção básica sem comprometer a mobilidade. Concede pontos de ação adicionais ao portador.",
      en: "A light armor that offers basic protection without compromising mobility. Grants additional action points to the wearer.",
    },
    baseEffect: {
      ptBR: "+2 pontos de ação bônus (PA total se torna 10 por turno). Escudo não remove este bônus.",
      en: "+2 bonus action points (total PA becomes 10 per turn). Shield does not remove this bonus.",
    },
    abilities: [],
  },

  // 2) Armadura Média
  {
    id: "armor-medium",
    name: { ptBR: "Armadura Média", en: "Medium Armor" },
    cost: 35,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: false,
    description: {
      ptBR: "Uma armadura média que equilibra proteção e mobilidade. Possui capacidade de reduzir dano de armas poderosas.",
      en: "A medium armor that balances protection and mobility. Has the ability to reduce damage from powerful weapons.",
    },
    baseEffect: {
      ptBR: "Ao receber dano de uma arma que causa mais de 1 de dano, em um resultado de 4+ reduza o dano em 1 (mínimo 1). Deve ser usado após falhar na rolagem de defesa. Escudo não remove este bônus.",
      en: "When taking damage from a weapon that causes more than 1 damage, on a roll of 4+ reduce damage by 1 (minimum 1). Must be used after failing the defense roll. Shield does not remove this bonus.",
    },
    abilities: [],
  },

  // 3) Armadura Pesada
  {
    id: "armor-heavy",
    name: { ptBR: "Armadura Pesada", en: "Heavy Armor" },
    cost: 60,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: false,
    description: {
      ptBR: "Uma armadura pesada que oferece excelente proteção e inspira confiança nos aliados ao redor.",
      en: "A heavy armor that offers excellent protection and inspires confidence in nearby allies.",
    },
    baseEffect: {
      ptBR: "+1 Liderança. Escudo não remove este bônus.",
      en: "+1 Leadership. Shield does not remove this bonus.",
    },
    abilities: [],
  },

  // ============================================
  // MAGICAL LIGHT ARMORS (50 coins each)
  // ============================================

  // 4) Armadura da Noite
  {
    id: "armor-night",
    name: { ptBR: "Armadura da Noite", en: "Night Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve mágica envolta em sombras que dificulta ataques à distância contra o portador.",
      en: "A magical light armor shrouded in shadows that makes ranged attacks against the wearer more difficult.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. -1 para acertar em todos os ataques à distância contra o portador.",
      en: "Counts as light armor. -1 to hit for all ranged attacks against the wearer.",
    },
    abilities: [],
  },

  // 5) Peles de Berserker
  {
    id: "armor-berserker-hides",
    name: { ptBR: "Peles de Berserker", en: "Berserker Hides" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Peles encantadas que canalizam a fúria dos berserkers antigos, aumentando a força e velocidade do portador.",
      en: "Enchanted hides that channel the fury of ancient berserkers, increasing the wearer's strength and speed.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. +1 Força e +1 Movimento.",
      en: "Counts as light armor. +1 Strength and +1 Movement.",
    },
    abilities: [],
  },

  // 6) Cota do Guardião
  {
    id: "armor-guardian-mail",
    name: { ptBR: "Cota do Guardião", en: "Guardian's Mail" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma cota de malha mágica que pode absorver completamente um ataque uma vez por batalha.",
      en: "A magical chainmail that can completely absorb one attack once per battle.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Uma vez por batalha, ignore completamente um ataque (ative quando desejar).",
      en: "Counts as light armor. Once per battle, completely ignore one attack (trigger when you want).",
    },
    abilities: [],
  },

  // 7) Armadura do Atirador Errante
  {
    id: "armor-wandering-shooter",
    name: { ptBR: "Armadura do Atirador Errante", en: "Wandering Shooter's Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve encantada que permite ao atirador se reposicionar rapidamente após disparar.",
      en: "An enchanted light armor that allows the shooter to quickly reposition after firing.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Após realizar um disparo, mova 2\" de graça.",
      en: "Counts as light armor. After performing a shot, move 2\" for free.",
    },
    abilities: [],
  },

  // 8) Armadura do Duelista
  {
    id: "armor-duelist",
    name: { ptBR: "Armadura do Duelista", en: "Duelist's Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve mágica feita para combatentes que preferem duelos individuais, potencializando ataques em combate singular.",
      en: "A magical light armor made for fighters who prefer individual duels, empowering attacks in single combat.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Se engajado com apenas 1 inimigo a até 1\", o primeiro ataque corpo a corpo causa +1 de dano.",
      en: "Counts as light armor. If engaged with only 1 enemy within 1\", the first melee attack deals +1 damage.",
    },
    abilities: [],
  },

  // 9) Armadura do Caçador
  {
    id: "armor-hunter",
    name: { ptBR: "Armadura do Caçador", en: "Hunter's Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve encantada que recompensa quem ataca primeiro, concedendo força extra contra inimigos desprevenidos.",
      en: "An enchanted light armor that rewards those who strike first, granting extra strength against unprepared enemies.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Se atacar um inimigo que ainda não agiu neste turno, ganhe +1F para essa ativação.",
      en: "Counts as light armor. If attacking an enemy that hasn't acted this turn, gain +1 Strength for that activation.",
    },
    abilities: [],
  },

  // 10) Armadura do Predador Ágil
  {
    id: "armor-agile-predator",
    name: { ptBR: "Armadura do Predador Ágil", en: "Agile Predator's Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve mágica que concede agilidade sobrenatural, permitindo desengajar após golpear o inimigo.",
      en: "A magical light armor that grants supernatural agility, allowing disengagement after striking the enemy.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Após causar dano corpo a corpo, mova 3\" em qualquer direção. Pode sair do combate sem ataque de oportunidade.",
      en: "Counts as light armor. After dealing melee damage, move 3\" in any direction. Can leave combat without opportunity attack.",
    },
    abilities: [],
  },

  // 11) Armadura do Arqueiro Rúnico
  {
    id: "armor-runic-archer",
    name: { ptBR: "Armadura do Arqueiro Rúnico", en: "Runic Archer's Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve gravada com runas arcanas que permitem que disparos penetrem escudos inimigos.",
      en: "A light armor engraved with arcane runes that allow shots to penetrate enemy shields.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Disparos ignoram escudos.",
      en: "Counts as light armor. Shots ignore shields.",
    },
    abilities: [],
  },

  // 12) Armadura do Lobo de Guerra
  {
    id: "armor-war-wolf",
    name: { ptBR: "Armadura do Lobo de Guerra", en: "War Wolf Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve mágica que fortalece ataques coordenados com aliados, aprimorando a penetração das armas.",
      en: "A magical light armor that strengthens coordinated attacks with allies, enhancing weapon penetration.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Se um aliado estiver a até 1\" do mesmo alvo, uma arma à sua escolha ganha -1 de penetração até o fim da ativação.",
      en: "Counts as light armor. If an ally is within 1\" of the same target, one weapon of your choice gains -1 penetration until the end of the activation.",
    },
    abilities: [],
  },

  // 13) Armadura da Investida
  {
    id: "armor-charge",
    name: { ptBR: "Armadura da Investida", en: "Charge Armor" },
    cost: 50,
    category: "armor",
    weight: "light",
    save: "6+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura leve encantada que canaliza o momento de uma investida em poder destrutivo adicional.",
      en: "An enchanted light armor that channels the momentum of a charge into additional destructive power.",
    },
    baseEffect: {
      ptBR: "Conta como armadura leve. Se você mover 4\" ou mais antes do primeiro ataque, ele causa +1 de dano.",
      en: "Counts as light armor. If you move 4\" or more before your first attack, it deals +1 damage.",
    },
    abilities: [],
  },

  // ============================================
  // MAGICAL MEDIUM ARMORS (80 coins each)
  // ============================================

  // 14) Armadura do Contra-Ataque
  {
    id: "armor-counterattack",
    name: { ptBR: "Armadura do Contra-Ataque", en: "Counterattack Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média mágica que permite contra-atacar automaticamente quando o portador defende com perfeição.",
      en: "A magical medium armor that allows automatic counterattacks when the wearer defends perfectly.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Na rolagem de defesa com resultado 6, faça um ataque corpo a corpo gratuito contra o inimigo dentro do alcance da arma. Não funciona com disparos.",
      en: "Counts as medium armor. On a defense roll of 6, make a free melee attack against the enemy within weapon range. Does not work with shots.",
    },
    abilities: [],
  },

  // 15) Armadura do Veterano
  {
    id: "armor-veteran",
    name: { ptBR: "Armadura do Veterano", en: "Veteran's Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média encantada que transforma a dor em fúria, aumentando a força dos ataques subsequentes.",
      en: "An enchanted medium armor that transforms pain into fury, increasing the strength of subsequent attacks.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Após receber dano, ganhe +1F no próximo ataque. Máximo de 2 vezes por turno.",
      en: "Counts as medium armor. After taking damage, gain +1 Strength on the next attack. Maximum 2 times per turn.",
    },
    abilities: [],
  },

  // 16) Armadura da Guarda Antiga
  {
    id: "armor-ancient-guard",
    name: { ptBR: "Armadura da Guarda Antiga", en: "Ancient Guard Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média mágica imbuída com a presença de comandantes antigos, inspirando liderança nos aliados próximos.",
      en: "A magical medium armor imbued with the presence of ancient commanders, inspiring leadership in nearby allies.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Aliados a até 3\" ganham +1 liderança.",
      en: "Counts as medium armor. Allies within 3\" gain +1 leadership.",
    },
    abilities: [],
  },

  // 17) Armadura do Derrubador
  {
    id: "armor-knockdown",
    name: { ptBR: "Armadura do Derrubador", en: "Knockdown Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média encantada que potencializa golpes devastadores, derrubando inimigos e os deixando vulneráveis.",
      en: "An enchanted medium armor that empowers devastating blows, knocking down enemies and leaving them vulnerable.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Se causar 2+ de dano, derrube o inimigo. Ataques contra ele ganham +1 de crítico.",
      en: "Counts as medium armor. If dealing 2+ damage, knock down the enemy. Attacks against them get +1 critical.",
    },
    abilities: [],
  },

  // 18) Armadura do Gladiador
  {
    id: "armor-gladiator",
    name: { ptBR: "Armadura do Gladiador", en: "Gladiator's Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média mágica usada pelos gladiadores mais habilidosos, permitindo rolar novamente resultados ruins em combate.",
      en: "A magical medium armor worn by the most skilled gladiators, allowing re-rolls of poor combat results.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Pode re-rolar resultado de 1 no dado de H.L.",
      en: "Counts as medium armor. Can re-roll a result of 1 on the Fight Skill die.",
    },
    abilities: [],
  },

  // 19) Armadura da Resistência Brutal
  {
    id: "armor-brutal-resistance",
    name: { ptBR: "Armadura da Resistência Brutal", en: "Brutal Resistance Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média encantada com magia de proteção extrema, capaz de ignorar dano completamente em momentos críticos.",
      en: "A medium armor enchanted with extreme protective magic, capable of completely ignoring damage at critical moments.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Ao fazer a rolagem de redução de dano, em resultado de 6 ignore o dano completamente.",
      en: "Counts as medium armor. When making the damage reduction roll, on a result of 6 ignore the damage completely.",
    },
    abilities: [],
  },

  // 20) Armadura de Espinhos
  {
    id: "armor-thorns",
    name: { ptBR: "Armadura de Espinhos", en: "Thorn Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média coberta de espinhos mágicos que ferem automaticamente qualquer um que entre em combate com o portador.",
      en: "A medium armor covered in magical thorns that automatically wound anyone who enters combat with the wearer.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Causa dano de impacto toda vez que você entrar em combate com uma entidade. Dano de impacto com -1 de penetração.",
      en: "Counts as medium armor. Deals impact damage every time you enter combat with an entity. Impact damage with -1 penetration.",
    },
    abilities: [],
  },

  // 21) Armadura de Carne Viva
  {
    id: "armor-living-flesh",
    name: { ptBR: "Armadura de Carne Viva", en: "Living Flesh Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média feita de matéria orgânica encantada que regenera os ferimentos do portador continuamente.",
      en: "A medium armor made of enchanted organic matter that continuously regenerates the wearer's wounds.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Regenere d2 PV no fim da sua ativação.",
      en: "Counts as medium armor. Regenerate d2 HP at the end of your activation.",
    },
    abilities: [],
  },

  // 22) Armadura do Mestre de Batalha
  {
    id: "armor-battle-master",
    name: { ptBR: "Armadura do Mestre de Batalha", en: "Battle Master's Armor" },
    cost: 80,
    category: "armor",
    weight: "medium",
    save: "5+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura média mágica que aprimora as habilidades de combate do portador, concedendo maestria com qualquer arma equipada.",
      en: "A magical medium armor that enhances the wearer's combat abilities, granting mastery with any equipped weapon.",
    },
    baseEffect: {
      ptBR: "Conta como armadura média. Ganhe +1 H.L e bônus de -1P em qualquer arma equipada à sua escolha.",
      en: "Counts as medium armor. Gain +1 Fight Skill and -1 Penetration bonus on any one equipped weapon of your choice.",
    },
    abilities: [],
  },

  // ============================================
  // MAGICAL HEAVY ARMORS (115 coins each)
  // ============================================

  // 23) Armadura de Casco
  {
    id: "armor-shell",
    name: { ptBR: "Armadura de Casco", en: "Shell Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada mágica reforçada como um casco, aumentando a resistência natural do portador.",
      en: "A magical heavy armor reinforced like a shell, increasing the wearer's natural resilience.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. +1R bônus.",
      en: "Counts as heavy armor. +1 Resilience bonus.",
    },
    abilities: [],
  },

  // 24) Armadura de Runas Explosivas
  {
    id: "armor-explosive-runes",
    name: { ptBR: "Armadura de Runas Explosivas", en: "Explosive Runes Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada coberta de runas voláteis que explodem ao receber dano, retaliando contra inimigos próximos.",
      en: "A heavy armor covered in volatile runes that explode when taking damage, retaliating against nearby enemies.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Ao receber dano, explode: 1 dano=gatilho 6+, 2 dano=gatilho 5+, 3+ dano=gatilho 3+. Explosão: acerto automático 4F, -2P, 1 de dano em um alvo escolhido a até 1\". Ocorre mesmo se o dano matar o usuário.",
      en: "Counts as heavy armor. When taking damage, explodes: 1 dmg=6+ trigger, 2 dmg=5+ trigger, 3+ dmg=3+ trigger. Explosion: auto-hit 4 Strength, -2 Penetration, 1 damage to a chosen target within 1\". Occurs even if the damage kills the user.",
    },
    abilities: [],
  },

  // 25) Armadura do Bastião
  {
    id: "armor-bastion",
    name: { ptBR: "Armadura do Bastião", en: "Bastion Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada mágica que se torna ainda mais resistente quando o portador permanece firme em sua posição.",
      en: "A magical heavy armor that becomes even more resistant when the wearer holds their ground.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Se o usuário não se mover, +1 de armadura para o turno total.",
      en: "Counts as heavy armor. If the user does not move, +1 armor for the turn total.",
    },
    abilities: [],
  },

  // 26) Armadura do Intimidador
  {
    id: "armor-intimidator",
    name: { ptBR: "Armadura do Intimidador", en: "Intimidator's Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada mágica que emana uma aura de medo, dificultando que inimigos próximos acertem seus golpes.",
      en: "A magical heavy armor that emanates an aura of fear, making it harder for nearby enemies to land their blows.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Inimigos a até 2\" sofrem -1 para acertar o usuário em combate.",
      en: "Counts as heavy armor. Enemies within 2\" suffer -1 to hit the user in combat.",
    },
    abilities: [],
  },

  // 27) Armadura do Juggernaut
  {
    id: "armor-juggernaut",
    name: { ptBR: "Armadura do Juggernaut", en: "Juggernaut Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada encantada que permite empurrar inimigos com a força dos golpes corpo a corpo. O empurrão é opcional e requer teste de força.",
      en: "An enchanted heavy armor that allows pushing enemies with the force of melee blows. The push is optional and requires a strength test.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Ao causar dano corpo a corpo, empurre o inimigo 1\" em qualquer direção. O empurrão não causa ataque de oportunidade do usuário, mas pode causar de outros. Opcional — requer teste de força (sem bônus de arma).",
      en: "Counts as heavy armor. When dealing melee damage, push the enemy 1\" in any direction. The push does not cause the user's opportunity attack but may cause others'. Optional — requires a strength test (without weapon bonus).",
    },
    abilities: [],
  },

  // 28) Armadura da Guarda Imperial
  {
    id: "armor-imperial-guard",
    name: { ptBR: "Armadura da Guarda Imperial", en: "Imperial Guard Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada mágica usada pelos guardas imperiais de elite, cuja presença inspira coragem em todos os aliados próximos.",
      en: "A magical heavy armor worn by elite imperial guards, whose presence inspires courage in all nearby allies.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Aliados a até 6\" podem usar sua liderança para testes de moral.",
      en: "Counts as heavy armor. Allies within 6\" can use your leadership for morale tests.",
    },
    abilities: [],
  },

  // 29) Armadura da Marcha de Ferro
  {
    id: "armor-iron-march",
    name: { ptBR: "Armadura da Marcha de Ferro", en: "Iron March Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada encantada com magia de estabilidade absoluta, tornando o portador inabalável no campo de batalha.",
      en: "A heavy armor enchanted with absolute stability magic, making the wearer immovable on the battlefield.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Não pode ser empurrado ou derrubado.",
      en: "Counts as heavy armor. Cannot be pushed or knocked down.",
    },
    abilities: [],
  },

  // 30) Armadura do Tirano
  {
    id: "armor-tyrant",
    name: { ptBR: "Armadura do Tirano", en: "Tyrant's Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada mágica que emana terror quando o portador derrota um inimigo, desmoralizando todos ao redor.",
      en: "A magical heavy armor that emanates terror when the wearer defeats an enemy, demoralizing everyone around.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Ao derrotar um inimigo, inimigos a até 3\" rolam 1d6: 1-3 perdem 1 PA no próximo turno, 4-6 perdem 2 PA.",
      en: "Counts as heavy armor. When defeating an enemy, enemies within 3\" roll 1d6: 1-3 lose 1 AP next turn, 4-6 lose 2 AP.",
    },
    abilities: [],
  },

  // 31) Armadura da Fortaleza Viva
  {
    id: "armor-living-fortress",
    name: { ptBR: "Armadura da Fortaleza Viva", en: "Living Fortress Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada encantada que age como uma fortaleza ambulante, absorvendo dano periodicamente.",
      en: "An enchanted heavy armor that acts as a walking fortress, periodically absorbing damage.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Uma vez por turno, ignore 1 de dano.",
      en: "Counts as heavy armor. Once per turn, ignore 1 damage.",
    },
    abilities: [],
  },

  // 32) Armadura do Campeão
  {
    id: "armor-champion",
    name: { ptBR: "Armadura do Campeão", en: "Champion's Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada mágica que potencializa o portador quando cercado por múltiplos inimigos, recompensando a bravura.",
      en: "A magical heavy armor that empowers the wearer when surrounded by multiple enemies, rewarding bravery.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Se iniciar o turno com 2+ inimigos engajados, ataques causam +1 de dano.",
      en: "Counts as heavy armor. If starting the turn with 2+ enemies engaged, attacks deal +1 damage.",
    },
    abilities: [],
  },

  // 33) Armadura do Guarda-Costas
  {
    id: "armor-bodyguard",
    name: { ptBR: "Armadura do Guarda-Costas", en: "Bodyguard Armor" },
    cost: 115,
    category: "armor",
    weight: "heavy",
    save: "4+",
    isMagical: true,
    description: {
      ptBR: "Uma armadura pesada encantada que permite ao portador proteger aliados próximos, redirecionando ataques para si mesmo.",
      en: "An enchanted heavy armor that allows the wearer to protect nearby allies, redirecting attacks to themselves.",
    },
    baseEffect: {
      ptBR: "Conta como armadura pesada. Se um aliado a até 1\" for alvo de um ataque, você pode redirecionar esse ataque para si mesmo.",
      en: "Counts as heavy armor. If an ally within 1\" is targeted by an attack, you can redirect that attack to yourself.",
    },
    abilities: [],
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getArmorById(id: string): Armor | undefined {
  return armors.find((armor) => armor.id === id);
}

export function getBasicArmors(): Armor[] {
  return armors.filter((armor) => !armor.isMagical);
}

export function getMagicalArmors(): Armor[] {
  return armors.filter((armor) => armor.isMagical);
}
