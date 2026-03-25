import type { Weapon } from "@/types/game";

export const weapons: Weapon[] = [
  // ============================================
  // BASIC WEAPONS
  // ============================================

  // 1) Espada, 1 mão
  {
    id: "sword-1h",
    name: { ptBR: "Espada (1 mão)", en: "Sword (1-handed)" },
    cost: 10,
    category: "weapon",
    weaponType: "sword",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-", range: "-" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Uma espada versátil de uma mão, ideal para combate corpo a corpo com opções defensivas e ofensivas.",
      en: "A versatile one-handed sword, ideal for melee combat with both defensive and offensive options.",
    },
    abilities: [
      {
        name: { ptBR: "Corte Frontal", en: "Front Slash" },
        description: {
          ptBR: "Ataque básico. Custa 3(PA).",
          en: "Basic attack. Costs 3 A.P.",
        },
        paCost: 3,
      },
      {
        name: { ptBR: "Reposte", en: "Riposte" },
        description: {
          ptBR: "Entre em uma postura na qual todo ataque corpo a corpo que errar feito contra você, faça um ataque (corte frontal) de graça no oponente. O gatilho para essa habilidade acontece quando seu oponente errar um ataque na comparação de habilidade de luta e quando falhar sua defesa. Custa 5(PA).",
          en: "Enter a stance where every melee attack that misses you triggers a free Front Slash against the opponent. This ability triggers when your opponent fails the fight skill comparison or when you successfully defend. Costs 5 A.P.",
        },
        paCost: 5,
      },
      {
        name: { ptBR: "Tendão de Aquiles", en: "Achilles' Tendon" },
        description: {
          ptBR: "Diminui pela metade o movimento do inimigo pela sua próxima ativação, infligindo 1 ponto de dano e custando 4(P.A).",
          en: "Halves the enemy's movement for their next activation, dealing 1 damage. Costs 4 A.P.",
        },
        paCost: 4,
      },
    ],
  },

  // 2) Espada, 2 mãos
  {
    id: "sword-2h",
    name: { ptBR: "Espada (2 mãos)", en: "Sword (2-handed)" },
    cost: 20,
    category: "weapon",
    weaponType: "sword",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "2", strength: "+1", penetration: "-1", range: "1 polegada" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Uma grande espada de duas mãos com alcance estendido e capacidade de atingir múltiplos alvos.",
      en: "A large two-handed sword with extended reach and the ability to hit multiple targets.",
    },
    abilities: [
      {
        name: { ptBR: "Corte Frontal", en: "Front Slash" },
        description: {
          ptBR: "Ataca um inimigo causando 2 pontos de dano. Custo 5(P.A).",
          en: "Attacks an enemy dealing 2 damage. Costs 5 A.P.",
        },
        paCost: 5,
      },
      {
        name: { ptBR: "Corte Lateral", en: "Side Slash" },
        description: {
          ptBR: "Ataca até 3 modelos engajados em combate com você, causando 2 pontos de dano. Custa 8(P.A).",
          en: "Attacks up to 3 models engaged in combat with you, dealing 2 damage. Costs 8 A.P.",
        },
        paCost: 8,
      },
      {
        name: { ptBR: "Bater com o Pomo", en: "Pommel Strike" },
        description: {
          ptBR: "Ataque que atordoa o oponente, se acertar causa 1 ponto de dano e deixe seu oponente atordoado até o final de sua próxima ativação. Custo: 5(P.A)",
          en: "An attack that stuns the opponent. If it hits, deals 1 damage and stuns the opponent until the end of their next activation. Costs 5 A.P.",
        },
        paCost: 5,
      },
    ],
  },

  // 3) Machado, 1 mão
  {
    id: "axe-1h",
    name: { ptBR: "Machado (1 mão)", en: "Axe (1-handed)" },
    cost: 10,
    category: "weapon",
    weaponType: "axe",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "-" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um machado compacto de uma mão com boa penetração e capacidade de desabilitar escudos.",
      en: "A compact one-handed axe with good penetration and the ability to disable shields.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: { ptBR: "Ataque básico. Custa 3(P.A).", en: "Basic attack. Costs 3 A.P." },
        paCost: 3,
      },
      {
        name: { ptBR: "Desabilitar Escudo", en: "Disable Shield" },
        description: {
          ptBR: "Ataca o escudo do oponente, desabilitando ele com um rolamento de 4+ por 1 turno. Custa 5(P.A).",
          en: "Attacks the opponent's shield, disabling it on a roll of 4+ for 1 turn. Costs 5 A.P.",
        },
        paCost: 5,
      },
    ],
  },

  // 4) Machado, 2 mãos
  {
    id: "axe-2h",
    name: { ptBR: "Machado (2 mãos)", en: "Axe (2-handed)" },
    cost: 20,
    category: "weapon",
    weaponType: "axe",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "d3", strength: "+2", penetration: "-1", range: "1 polegada" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um machado devastador de duas mãos com dano variável e alta força.",
      en: "A devastating two-handed axe with variable damage and high strength.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: {
          ptBR: "Ataque básico. Crítico. Custo 5(P.A).",
          en: "Basic attack. Critical. Costs 5 A.P.",
        },
        paCost: 5,
      },
      {
        name: { ptBR: "Desabilitar Escudo", en: "Disable Shield" },
        description: {
          ptBR: "Desabilita o escudo do oponente por um turno. Custa 5(PA).",
          en: "Disables the opponent's shield for one turn. Costs 5 A.P.",
        },
        paCost: 5,
      },
      {
        name: { ptBR: "Investida Berserk", en: "Berserk Charge" },
        description: {
          ptBR: "Ataque dois alvos que estejam a pelo menos 3 polegadas um do outro. Se um inimigo estiver dentro do alcance da investida você pode investir nele, atacar ele e investir no outro e atacar ele. Ambos ataques são básicos. Esse ataque não deixa você sair de combate sem tomar um ataque de oportunidade. Esse ataque só pode ser usado fora de combate. Custa 8(P.A).",
          en: "Attack two targets that are at least 3 inches apart. If an enemy is within charge range, you can charge and attack them, then charge and attack the second target. Both attacks are basic. This attack doesn't let you leave combat without taking an opportunity attack. Can only be used outside of combat. Costs 8 A.P.",
        },
        paCost: 8,
      },
    ],
  },

  // 5) Lança, 1 mão
  {
    id: "spear-1h",
    name: { ptBR: "Lança (1 mão)", en: "Spear (1-handed)" },
    cost: 10,
    category: "weapon",
    weaponType: "spear",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "2" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Uma lança de uma mão com alcance de 2 polegadas, ideal para manter distância.",
      en: "A one-handed spear with 2-inch range, ideal for keeping enemies at distance.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: { ptBR: "Ataque básico. Custa 4(PA).", en: "Basic attack. Costs 4 A.P." },
        paCost: 4,
      },
      {
        name: { ptBR: "Parede de Lança", en: "Spear Wall" },
        description: {
          ptBR: "Fique parado e esteja pronto para atacar, qualquer entidade que chegar perto de você automaticamente recebe um ataque, se esse ataque acertar você é empurrado para trás por 1 polegada. Use o ataque básico como esse ataque. Essa parede dura até o final do turno total. Custa 6(PA).",
          en: "Stand still and ready to attack — any entity that comes close automatically receives an attack. If this attack hits, the enemy is pushed back 1 inch. Uses basic attack profile. Lasts until end of full turn. Costs 6 A.P.",
        },
        paCost: 6,
      },
    ],
  },

  // 6) Alabarda, 2 mãos
  {
    id: "halberd-2h",
    name: { ptBR: "Alabarda (2 mãos)", en: "Halberd (2-handed)" },
    cost: 20,
    category: "weapon",
    weaponType: "halberd",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-1", range: "2" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Uma alabarda versátil de duas mãos com alcance e capacidade de controlar o posicionamento do inimigo.",
      en: "A versatile two-handed halberd with reach and the ability to control enemy positioning.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: { ptBR: "Ataque básico. Custa 4(PA).", en: "Basic attack. Costs 4 A.P." },
        paCost: 4,
      },
      {
        name: { ptBR: "Manusear", en: "Maneuver" },
        description: {
          ptBR: "Puxa a entidade que quiser até 2 polegadas quadrado para perto de você ou longe, a entidade deve permanecer a pelo menos 2 polegadas de você. Custa 5(PA).",
          en: "Pull any entity up to 2 inches closer or push them away. The entity must remain at least 2 inches from you. Costs 5 A.P.",
        },
        paCost: 5,
      },
      {
        name: { ptBR: "Derrubar", en: "Knockdown" },
        description: {
          ptBR: "Ataque as pernas do seu oponente, fazendo ele cair no chão e ficar deitado até seu próximo turno, essa condição deixa seu oponente mais vulnerável a tomar acertos críticos, recebendo +1 no crítico para todos que atacam ele. Esse ataque causa 1 ponto de dano e tem -1 de penetração. Custa 6(PA).",
          en: "Attack your opponent's legs, knocking them to the ground until their next turn. This condition makes the opponent more vulnerable to critical hits, receiving +1 to critical for all attacks against them. Deals 1 damage with -1 penetration. Costs 6 A.P.",
        },
        paCost: 6,
      },
      {
        name: { ptBR: "Investida Poderosa", en: "Powerful Charge" },
        description: {
          ptBR: "Invista na direção de seu oponente se seu oponente estiver a mais de 4 polegadas de distância você recebe um bônus de +2 de força nesse ataque e -2 de penetração. Faça um ataque básico com essas características. Custa 6(P.A).",
          en: "Charge toward your opponent — if they are more than 4 inches away, gain +2 strength and -2 penetration for this attack. Make a basic attack with these characteristics. Costs 6 A.P.",
        },
        paCost: 6,
      },
    ],
  },

  // 7) Martelo, 1 mão
  {
    id: "hammer-1h",
    name: { ptBR: "Martelo (1 mão)", en: "Hammer (1-handed)" },
    cost: 10,
    category: "weapon",
    weaponType: "hammer",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-1", range: "-" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um martelo sólido de uma mão com bom bônus de força e penetração.",
      en: "A solid one-handed hammer with good strength bonus and penetration.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: { ptBR: "Ataque básico. Custa 3(PA).", en: "Basic attack. Costs 3 A.P." },
        paCost: 3,
      },
    ],
  },

  // 8) Martelo, 2 mãos
  {
    id: "hammer-2h",
    name: { ptBR: "Martelo (2 mãos)", en: "Hammer (2-handed)" },
    cost: 20,
    category: "weapon",
    weaponType: "hammer",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "2", strength: "+1", penetration: "-3", range: "1 polegada" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um martelo pesado de duas mãos com penetração devastadora e capacidade de atordoar e varrer inimigos.",
      en: "A heavy two-handed hammer with devastating penetration and the ability to stun and sweep enemies.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: {
          ptBR: "Bata no oponente causando 2 de dano. Custa 5(PA).",
          en: "Hit the opponent dealing 2 damage. Costs 5 A.P.",
        },
        paCost: 5,
      },
      {
        name: { ptBR: "Atordoar", en: "Stun" },
        description: {
          ptBR: "Ataque o inimigo deixando ele atordoado, em seu turno ele terá -1 de F e todos ataques terão bônus de (-1) adicional em sua penetração. Esse efeito tem duração até a próxima ativação do modelo atordoado e só ocorre se esse ataque causar dano. Causa 2 pontos de dano. Custa 6(P.A).",
          en: "Attack the enemy, stunning them. During their turn they suffer -1 Strength and all attacks gain an additional -1 penetration bonus. This effect lasts until the stunned model's next activation and only occurs if this attack deals damage. Deals 2 damage. Costs 6 A.P.",
        },
        paCost: 6,
      },
      {
        name: { ptBR: "Varrer", en: "Sweep" },
        description: {
          ptBR: "Bater em até 3 oponentes engajados em combate, se conseguir, eles são movidos para trás 2 polegadas, você escolhe se vai atrás deles ou permanece no lugar escolhido. Eles são movidos diretamente para trás em linha reta. Esse ataque causa 2 pontos de dano, tem somente +1F na sua característica e -1 em P. Custa 7(PA).",
          en: "Hit up to 3 opponents engaged in combat. If successful, they are pushed back 2 inches — you choose whether to follow or stay. They are pushed directly backward in a straight line. Deals 2 damage, with only +1F and -1P characteristics. Costs 7 A.P.",
        },
        paCost: 7,
      },
    ],
  },

  // 9) Cutelo, 2 mãos
  {
    id: "cleaver-2h",
    name: { ptBR: "Cutelo (2 mãos)", en: "Cleaver (2-handed)" },
    cost: 20,
    category: "weapon",
    weaponType: "cleaver",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+2", penetration: "-1", range: "1 polegada" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um cutelo brutal de duas mãos que causa sangramento e pode executar inimigos feridos.",
      en: "A brutal two-handed cleaver that causes bleeding and can execute wounded enemies.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: {
          ptBR: "Inflige 1 dano, e deixa o alvo sangrando. Custo: 4(P.A).",
          en: "Deals 1 damage and causes the target to bleed. Costs 4 A.P.",
        },
        paCost: 4,
      },
      {
        name: { ptBR: "Executar", en: "Execute" },
        description: {
          ptBR: "Execute seu oponente, caso ele tenha ⅓ de seu ponto de vida restante ataque ele causando 2 de dano. Esse ataque pode gerar o efeito de sangrar que nem o ataque básico. Custo: 5(P.A).",
          en: "Execute your opponent — if they have ⅓ of their hit points remaining, attack dealing 2 damage. This attack can also cause bleeding like the basic attack. Costs 5 A.P.",
        },
        paCost: 5,
      },
    ],
  },

  // 10) Mangual, 1 mão
  {
    id: "flail-1h",
    name: { ptBR: "Mangual (1 mão)", en: "Flail (1-handed)" },
    cost: 10,
    category: "weapon",
    weaponType: "flail",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-", range: "-" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um mangual de uma mão que ignora o bônus de armadura que um escudo concede.",
      en: "A one-handed flail that ignores the armor bonus granted by a shield.",
    },
    specialRules: {
      ptBR: "Ignora o bônus de armadura que um escudo concede.",
      en: "Ignores the armor bonus granted by a shield.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: {
          ptBR: "1 de dano e quando rolar um crítico aplique atordoar por 1 turno. Custo: 3(P.A).",
          en: "1 damage and on a critical hit, apply stun for 1 turn. Costs 3 A.P.",
        },
        paCost: 3,
      },
      {
        name: { ptBR: "Caçar a Cabeça", en: "Headhunter" },
        description: {
          ptBR: "Faça um ataque com -1 para acertar, se acertar o alvo, você ganha um bônus de +1 de força adicional e -1P. Custo: 3(P.A).",
          en: "Make an attack with -1 to hit. If you hit, gain +1 additional strength and -1P. Costs 3 A.P.",
        },
        paCost: 3,
      },
    ],
  },

  // 11) Mangual, 2 mãos
  {
    id: "flail-2h",
    name: { ptBR: "Mangual (2 mãos)", en: "Flail (2-handed)" },
    cost: 20,
    category: "weapon",
    weaponType: "flail",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "d3", strength: "+2", penetration: "-", range: "1 polegada" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um mangual pesado de duas mãos que ignora o bônus de armadura que o escudo concede.",
      en: "A heavy two-handed flail that ignores the armor bonus granted by a shield.",
    },
    specialRules: {
      ptBR: "Ignora o bônus de armadura que o escudo concede.",
      en: "Ignores the armor bonus granted by a shield.",
    },
    abilities: [
      {
        name: { ptBR: "Ataque Básico", en: "Basic Attack" },
        description: {
          ptBR: "D3 de dano e se rolar um crítico aplique atordoar 1 turno. Custo: 5(P.A).",
          en: "D3 damage and on a critical hit, apply stun for 1 turn. Costs 5 A.P.",
        },
        paCost: 5,
      },
      {
        name: { ptBR: "Caçar Cabeça", en: "Headhunter" },
        description: {
          ptBR: "Faça um ataque com -1 para acertar, se acertar o alvo, você ganha um bônus de +1 de força adicional e -1P. Custo: 5(P.A).",
          en: "Make an attack with -1 to hit. If you hit, gain +1 additional strength and -1P. Costs 5 A.P.",
        },
        paCost: 5,
      },
    ],
  },

  // 12) Lança de Arremesso (Dardo)
  {
    id: "javelin",
    name: { ptBR: "Lança de Arremesso", en: "Javelin" },
    cost: 10,
    category: "weapon",
    weaponType: "javelin",
    handSize: "1H",
    weaponRange: "both",
    weaponStats: { damage: "1", strength: "ver condição", penetration: "ver condição", range: "14" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Uma lança de arremesso que pode ser usada à distância ou em combate corpo a corpo. +1F e -1P se o alvo estiver em alcance curto. 14 polegadas de alcance.",
      en: "A throwing spear that can be used at range or in melee. +1F and -1P if target is at short range. 14 inches range.",
    },
    specialRules: {
      ptBR: "+1F e -1P se o alvo estiver em alcance curto.",
      en: "+1 Strength and -1 Penetration if the target is at short range.",
    },
    abilities: [
      {
        name: { ptBR: "Jogar Dardo", en: "Throw Javelin" },
        description: {
          ptBR: "Lance o dardo no seu oponente. Custo: 4(P.A).",
          en: "Throw the javelin at your opponent. Costs 4 A.P.",
        },
        paCost: 4,
      },
      {
        name: { ptBR: "Ataque Corpo a Corpo", en: "Melee Attack" },
        description: {
          ptBR: "Faça um ataque básico corpo a corpo. Custo: 4(P.A).",
          en: "Make a basic melee attack. Costs 4 A.P.",
        },
        paCost: 4,
      },
    ],
  },

  // 13) Besta, 2 mãos
  {
    id: "crossbow",
    name: { ptBR: "Besta", en: "Crossbow" },
    cost: 30,
    category: "weapon",
    weaponType: "crossbow",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "1", strength: "4", penetration: "-2", range: "20" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Uma besta de duas mãos que precisa ser recarregada após cada tiro. Não pode ser usada em combate corpo a corpo.",
      en: "A two-handed crossbow that must be reloaded after each shot. Cannot be used in melee combat.",
    },
    specialRules: {
      ptBR: "Após cada tiro feito com a besta você deve recarregar ela. A besta não pode ser usada em combate corpo a corpo.",
      en: "After each shot, the crossbow must be reloaded. Cannot be used in melee combat.",
    },
    abilities: [
      {
        name: { ptBR: "Atirar", en: "Shoot" },
        description: { ptBR: "Atire com a besta. Custo: 4(P.A).", en: "Fire the crossbow. Costs 4 A.P." },
        paCost: 4,
      },
      {
        name: { ptBR: "Prender no Lugar", en: "Pin Down" },
        description: {
          ptBR: "Atire no pé do seu alvo, deixando ele imóvel por um turno. Esse ataque é feito com -1 de penetração somente. Custo: 4(P.A).",
          en: "Shoot at your target's foot, making them immobile for one turn. This attack has only -1 penetration. Costs 4 A.P.",
        },
        paCost: 4,
      },
      {
        name: { ptBR: "Carregar", en: "Reload" },
        description: { ptBR: "Recarregue a besta. Custo: 4(P.A).", en: "Reload the crossbow. Costs 4 A.P." },
        paCost: 4,
      },
    ],
  },

  // 14) Arco de Guerra, 2 mãos
  {
    id: "war-bow",
    name: { ptBR: "Arco de Guerra", en: "War Bow" },
    cost: 15,
    category: "weapon",
    weaponType: "war-bow",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "20" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um arco de guerra de duas mãos para usar. Não pode ser usado em combate corpo a corpo.",
      en: "A two-handed war bow. Cannot be used in melee combat.",
    },
    specialRules: {
      ptBR: "Não pode ser usado em combate corpo a corpo.",
      en: "Cannot be used in melee combat.",
    },
    abilities: [
      {
        name: { ptBR: "Atirar Arco", en: "Shoot Bow" },
        description: { ptBR: "Atire com o arco. Custo: 4(P.A).", en: "Fire the bow. Costs 4 A.P." },
        paCost: 4,
      },
      {
        name: { ptBR: "Tiro Certeiro", en: "Precise Shot" },
        description: {
          ptBR: "Esse tiro tem característica -2P e ganha +1 em crítico. Custa 8(P.A).",
          en: "This shot has -2P characteristic and gains +1 to critical. Costs 8 A.P.",
        },
        paCost: 8,
      },
    ],
  },

  // 15) Mosquete, 2 mãos
  {
    id: "musket",
    name: { ptBR: "Mosquete", en: "Musket" },
    cost: 50,
    category: "weapon",
    weaponType: "musket",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "d3", strength: "5", penetration: "-2", range: "25" },
    isMagical: false,
    isShield: false,
    description: {
      ptBR: "Um mosquete poderoso de duas mãos. Não pode ser usado em combate corpo a corpo. Precisa ser recarregado após tiro.",
      en: "A powerful two-handed musket. Cannot be used in melee combat. Must be reloaded after each shot.",
    },
    specialRules: {
      ptBR: "Não pode ser usado em combate corpo a corpo. Precisa ser recarregado após tiro.",
      en: "Cannot be used in melee combat. Must be reloaded after each shot.",
    },
    abilities: [
      {
        name: { ptBR: "Atirar", en: "Shoot" },
        description: { ptBR: "Atire com o mosquete. Custo: 6(P.A).", en: "Fire the musket. Costs 6 A.P." },
        paCost: 6,
      },
      {
        name: { ptBR: "Carregar", en: "Reload" },
        description: { ptBR: "Recarregue o mosquete. Custo: 2(P.A).", en: "Reload the musket. Costs 2 A.P." },
        paCost: 2,
      },
    ],
  },

  // Escudo
  {
    id: "shield",
    name: { ptBR: "Escudo", en: "Shield" },
    cost: 10,
    category: "weapon",
    weaponType: "shield",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "-", strength: "-", penetration: "-", range: "-" },
    isMagical: false,
    isShield: true,
    description: {
      ptBR: "Segurado em uma de suas mãos. Dá mais +1 no seu total de armadura.",
      en: "Held in one hand. Grants +1 to your total armor.",
    },
    abilities: [
      {
        name: { ptBR: "Ameaçar", en: "Threaten" },
        description: {
          ptBR: "Force um inimigo modelo que esteja dentro do alcance da sua liderança em polegadas a fazer um teste de liderança, se ele falhar ele é obrigado a investir em você no próximo turno e só pode te atacar pelo próximo turno. Custo: 4(P.A).",
          en: "Force an enemy model within your leadership range in inches to make a leadership test. If they fail, they must charge you next turn and can only attack you for the next turn. Costs 4 A.P.",
        },
        paCost: 4,
      },
    ],
  },

  // ============================================
  // MAGICAL WEAPONS
  // ============================================

  // --- Magical Swords (1H) ---
  {
    id: "sword-duelo-eterno",
    name: { ptBR: "Espada do Duelo Eterno", en: "Sword of the Eternal Duel" },
    cost: 50,
    category: "weapon",
    weaponType: "sword",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-", range: "-" },
    isMagical: true,
    isShield: false,
    description: {
      ptBR: "Uma espada mágica que marca inimigos em duelo eterno.",
      en: "A magical sword that marks enemies in an eternal duel.",
    },
    abilities: [
      { name: { ptBR: "Corte Frontal", en: "Front Slash" }, description: { ptBR: "Ataque básico. Custa 3(PA).", en: "Basic attack. Costs 3 A.P." }, paCost: 3 },
      { name: { ptBR: "Reposte", en: "Riposte" }, description: { ptBR: "Entre em uma postura na qual todo ataque corpo a corpo que errar feito contra você, faça um ataque (corte frontal) de graça no oponente. O gatilho para essa habilidade acontece quando seu oponente errar um ataque na comparação de habilidade de luta e quando falhar sua defesa. Custa 5(PA).", en: "Enter a stance where every melee attack that misses you triggers a free Front Slash against the opponent. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Tendão de Aquiles", en: "Achilles' Tendon" }, description: { ptBR: "Diminui pela metade o movimento do inimigo pela sua próxima ativação, infligindo 1 ponto de dano e custando 4(P.A).", en: "Halves enemy movement for next activation, dealing 1 damage. Costs 4 A.P." }, paCost: 4 },
      {
        name: { ptBR: "Marca do Duelo", en: "Duel Mark" },
        description: {
          ptBR: "Quando você acerta um inimigo ele fica marcado. Enquanto estiver marcado sua arma ganha -1 penetração adicional e, se ele atacar outro alvo, recebe 1 dano automático. A marca dura até ele morrer ou você marcar outro inimigo. Se usar Reposte contra um inimigo marcado, o ataque recebe +1 força.",
          en: "When you hit an enemy, they become marked. While marked, your weapon gains -1 additional penetration and if they attack another target, they take 1 automatic damage. The mark lasts until they die or you mark another enemy. If you use Riposte against a marked enemy, the attack gains +1 strength.",
        },
      },
    ],
  },
  {
    id: "sword-reflexo-arcano",
    name: { ptBR: "Espada do Reflexo Arcano", en: "Sword of the Arcane Reflex" },
    cost: 50,
    category: "weapon",
    weaponType: "sword",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-", range: "-" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma espada mágica que permite contra-ataques arcanos ao defender com sucesso.", en: "A magical sword that allows arcane counter-attacks when successfully defending." },
    abilities: [
      { name: { ptBR: "Corte Frontal", en: "Front Slash" }, description: { ptBR: "Ataque básico. Custa 3(PA).", en: "Basic attack. Costs 3 A.P." }, paCost: 3 },
      { name: { ptBR: "Reposte", en: "Riposte" }, description: { ptBR: "Entre em uma postura na qual todo ataque corpo a corpo que errar feito contra você, faça um ataque (corte frontal) de graça no oponente. Custa 5(PA).", en: "Stance where missed melee attacks trigger a free Front Slash. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Tendão de Aquiles", en: "Achilles' Tendon" }, description: { ptBR: "Diminui pela metade o movimento do inimigo pela sua próxima ativação, infligindo 1 ponto de dano. Custa 4(P.A).", en: "Halves enemy movement for next activation, dealing 1 damage. Costs 4 A.P." }, paCost: 4 },
      {
        name: { ptBR: "Reflexo Arcano", en: "Arcane Reflex" },
        description: {
          ptBR: "Quando você defender com sucesso um ataque corpo a corpo, pode realizar um Corte frontal gratuito (0 P.A). Pode ocorrer 1 vez por turno. Esse ataque pode ser feito logo após sua defesa.",
          en: "When you successfully defend a melee attack, you can perform a free Front Slash (0 A.P.). Can occur once per turn. This attack can be made immediately after your defense.",
        },
      },
    ],
  },

  // --- Magical Swords (2H) ---
  {
    id: "sword-vento-cortante",
    name: { ptBR: "Lâmina do Vento Cortante", en: "Blade of the Cutting Wind" },
    cost: 75,
    category: "weapon",
    weaponType: "sword",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "2", strength: "+1", penetration: "-1", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma lâmina mágica que empurra inimigos com a força do vento.", en: "A magical blade that pushes enemies with the force of wind." },
    abilities: [
      { name: { ptBR: "Corte Frontal", en: "Front Slash" }, description: { ptBR: "Ataque básico causando 2 de dano. Custo 5(P.A).", en: "Basic attack dealing 2 damage. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Corte Lateral", en: "Side Slash" }, description: { ptBR: "Ataca até 3 modelos engajados causando 2 de dano. Custa 8(P.A).", en: "Attacks up to 3 engaged models dealing 2 damage. Costs 8 A.P." }, paCost: 8 },
      { name: { ptBR: "Bater com o Pomo", en: "Pommel Strike" }, description: { ptBR: "Atordoa o oponente, causa 1 dano. Custo: 5(P.A).", en: "Stuns opponent, deals 1 damage. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Vento Cortante", en: "Cutting Wind" },
        description: {
          ptBR: "Ao usar Corte frontal ou Corte lateral, você pode empurrar o alvo 2\" em vez de causar dano normal (causa 1 de dano). Se o alvo colidir com parede, obstáculo ou outro modelo, sofre +1 dano. Após empurrar um inimigo você pode avançar 1\" gratuitamente.",
          en: "When using Front Slash or Side Slash, you can push the target 2\" instead of dealing normal damage (deals 1 damage). If the target collides with a wall, obstacle, or another model, they take +1 damage. After pushing an enemy, you can advance 1\" for free.",
        },
      },
    ],
  },
  {
    id: "sword-fenda-dimensional",
    name: { ptBR: "Espada da Fenda Dimensional", en: "Dimensional Rift Sword" },
    cost: 75,
    category: "weapon",
    weaponType: "sword",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "2", strength: "+1", penetration: "-1", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma espada que corta através das dimensões, atingindo alvos além do alcance normal.", en: "A sword that cuts through dimensions, hitting targets beyond normal reach." },
    abilities: [
      { name: { ptBR: "Corte Frontal", en: "Front Slash" }, description: { ptBR: "Ataque básico causando 2 de dano. Custo 5(P.A).", en: "Basic attack dealing 2 damage. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Corte Lateral", en: "Side Slash" }, description: { ptBR: "Ataca até 3 modelos engajados causando 2 de dano. Custa 8(P.A).", en: "Attacks up to 3 engaged models dealing 2 damage. Costs 8 A.P." }, paCost: 8 },
      { name: { ptBR: "Bater com o Pomo", en: "Pommel Strike" }, description: { ptBR: "Atordoa o oponente, causa 1 dano. Custo: 5(P.A).", en: "Stuns opponent, deals 1 damage. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Fenda Dimensional", en: "Dimensional Rift" },
        description: {
          ptBR: "1 vez por turno, ao realizar Corte frontal, você pode atingir um inimigo até 4\" do alvo. O ataque atravessa o primeiro alvo sem afetá-lo.",
          en: "Once per turn, when performing Front Slash, you can hit an enemy up to 4\" from the target. The attack passes through the first target without affecting it.",
        },
      },
    ],
  },

  // --- Magical Axes (1H) ---
  {
    id: "axe-quebra-fortalezas",
    name: { ptBR: "Quebra-Fortalezas", en: "Fortress Breaker" },
    cost: 50,
    category: "weapon",
    weaponType: "axe",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "-" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um machado mágico que destrói as defesas do inimigo permanentemente.", en: "A magical axe that permanently destroys enemy defenses." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Ataque básico. Custa 3(P.A).", en: "Basic attack. Costs 3 A.P." }, paCost: 3 },
      { name: { ptBR: "Desabilitar Escudo", en: "Disable Shield" }, description: { ptBR: "Desabilita o escudo do oponente por um turno. Custa 5(P.A).", en: "Disables opponent's shield for one turn. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Quebrar Defesas", en: "Break Defenses" },
        description: {
          ptBR: "Ao causar dano, o alvo perde 1 ponto de armadura permanentemente durante a batalha. Em acerto crítico, ele também perde o escudo. Contra inimigos com 3+ armadura, recebe +1 dano. Esse efeito acontece uma vez somente para cada modelo. O acerto crítico de desabilitar o escudo é outro efeito e conta separadamente.",
          en: "When dealing damage, the target permanently loses 1 armor point for the battle. On a critical hit, they also lose their shield. Against enemies with 3+ armor, deals +1 damage. This effect occurs only once per model. The critical hit shield disable is a separate effect.",
        },
      },
    ],
  },
  {
    id: "axe-predador",
    name: { ptBR: "Machado do Predador", en: "Predator's Axe" },
    cost: 50,
    category: "weapon",
    weaponType: "axe",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "-" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um machado mágico que pune inimigos que tentam fugir.", en: "A magical axe that punishes enemies who try to flee." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Ataque básico. Custa 3(P.A).", en: "Basic attack. Costs 3 A.P." }, paCost: 3 },
      { name: { ptBR: "Desabilitar Escudo", en: "Disable Shield" }, description: { ptBR: "Desabilita o escudo do oponente por um turno. Custa 5(P.A).", en: "Disables opponent's shield for one turn. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Predador", en: "Predator" },
        description: {
          ptBR: "Se um inimigo tentar sair do combate corpo a corpo com você, seu ataque de oportunidade receberá +1 dano e +1 força. Se causar dano, o inimigo não pode continuar se movendo.",
          en: "If an enemy tries to leave melee combat with you, your opportunity attack receives +1 damage and +1 strength. If it deals damage, the enemy cannot continue moving.",
        },
      },
    ],
  },

  // --- Magical Axes (2H) ---
  {
    id: "axe-frenesi-antigo",
    name: { ptBR: "Machado do Frenesi Antigo", en: "Axe of the Ancient Frenzy" },
    cost: 75,
    category: "weapon",
    weaponType: "axe",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "d3", strength: "+2", penetration: "-1", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um machado antigo que recompensa com fúria ao matar inimigos.", en: "An ancient axe that rewards with fury upon killing enemies." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Ataque básico. Crítico. Custo 5(P.A).", en: "Basic attack. Critical. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Desabilitar Escudo", en: "Disable Shield" }, description: { ptBR: "Desabilita o escudo do oponente por um turno. Custa 5(PA).", en: "Disables opponent's shield for one turn. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Investida Berserk", en: "Berserk Charge" }, description: { ptBR: "Ataque dois alvos a pelo menos 3\" um do outro. Ambos ataques são básicos. Custa 8(P.A).", en: "Attack two targets at least 3\" apart. Both attacks are basic. Costs 8 A.P." }, paCost: 8 },
      {
        name: { ptBR: "Frenesi Antigo", en: "Ancient Frenzy" },
        description: {
          ptBR: "Ao matar um inimigo, recupere 3 P.A. Se errar seu próximo ataque, receba –1 defesa até sua próxima ativação.",
          en: "Upon killing an enemy, recover 3 A.P. If you miss your next attack, receive -1 defense until your next activation.",
        },
      },
    ],
  },
  {
    id: "axe-ruptura-selvagem",
    name: { ptBR: "Machado da Ruptura Selvagem", en: "Axe of Wild Rupture" },
    cost: 75,
    category: "weapon",
    weaponType: "axe",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "d3", strength: "+2", penetration: "-1", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um machado mágico que derruba e empurra inimigos com força selvagem.", en: "A magical axe that knocks down and pushes enemies with wild force." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Ataque básico. Crítico. Custo 5(P.A).", en: "Basic attack. Critical. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Desabilitar Escudo", en: "Disable Shield" }, description: { ptBR: "Desabilita o escudo do oponente por um turno. Custa 5(PA).", en: "Disables opponent's shield for one turn. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Investida Berserk", en: "Berserk Charge" }, description: { ptBR: "Ataque dois alvos a pelo menos 3\" um do outro. Custa 8(P.A).", en: "Attack two targets at least 3\" apart. Costs 8 A.P." }, paCost: 8 },
      {
        name: { ptBR: "Ruptura Selvagem", en: "Wild Rupture" },
        description: {
          ptBR: "Ao causar dano, o alvo deve fazer teste de força. Em falha, fica derrubado. Em acerto crítico, fica derrubado e é empurrado 2\".",
          en: "When dealing damage, the target must make a strength test. On failure, they are knocked down. On a critical hit, they are knocked down and pushed 2\".",
        },
      },
    ],
  },

  // --- Magical Spears (1H) ---
  {
    id: "spear-sentinela",
    name: { ptBR: "Lança da Sentinela", en: "Sentinel's Spear" },
    cost: 50,
    category: "weapon",
    weaponType: "spear",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "2" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma lança mágica que desacelera inimigos e permite atacar múltiplos alvos com a parede de lança.", en: "A magical spear that slows enemies and allows attacking multiple targets with the spear wall." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Custa 4(PA).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Parede de Lança", en: "Spear Wall" }, description: { ptBR: "Fique parado e pronto para atacar. Qualquer entidade que chegar perto recebe um ataque automático. Custa 6(PA).", en: "Stand ready. Any entity that comes close receives an automatic attack. Costs 6 A.P." }, paCost: 6 },
      {
        name: { ptBR: "Sentinela", en: "Sentinel" },
        description: {
          ptBR: "Inimigos que entrarem no alcance da lança (2\") sofrem –1 movimento. Ao usar Parede de Lança, você pode atacar até 2 inimigos diferentes no turno.",
          en: "Enemies entering the spear's range (2\") suffer -1 movement. When using Spear Wall, you can attack up to 2 different enemies per turn.",
        },
      },
    ],
  },
  {
    id: "spear-cacador-imovel",
    name: { ptBR: "Lança do Caçador Imóvel", en: "Spear of the Still Hunter" },
    cost: 50,
    category: "weapon",
    weaponType: "spear",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "2" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma lança mágica que recompensa a paciência com poder adicional.", en: "A magical spear that rewards patience with additional power." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Custa 4(PA).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Parede de Lança", en: "Spear Wall" }, description: { ptBR: "Fique parado e pronto para atacar. Custa 6(PA).", en: "Stand ready to attack. Costs 6 A.P." }, paCost: 6 },
      {
        name: { ptBR: "Caçador Imóvel", en: "Still Hunter" },
        description: {
          ptBR: "Se você não se mover no turno, seu próximo ataque recebe +1 força e +1 penetração. Esse bônus também se aplica à Parede de Lança.",
          en: "If you don't move this turn, your next attack gains +1 strength and +1 penetration. This bonus also applies to Spear Wall.",
        },
      },
    ],
  },

  // --- Magical Halberds (2H) ---
  {
    id: "halberd-pastor-almas",
    name: { ptBR: "Alabarda do Pastor de Almas", en: "Halberd of the Soul Shepherd" },
    cost: 75,
    category: "weapon",
    weaponType: "halberd",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-1", range: "2" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma alabarda mágica que manipula posicionamento inimigo com poder sobrenatural.", en: "A magical halberd that manipulates enemy positioning with supernatural power." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Custa 4(PA).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Manusear", en: "Maneuver" }, description: { ptBR: "Puxa ou empurra entidade até 2\". Custa 5(PA).", en: "Pull or push entity up to 2\". Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Derrubar", en: "Knockdown" }, description: { ptBR: "Derruba oponente, +1 crítico para todos. Causa 1 dano, -1P. Custa 6(PA).", en: "Knocks down opponent, +1 critical for all. Deals 1 damage, -1P. Costs 6 A.P." }, paCost: 6 },
      { name: { ptBR: "Investida Poderosa", en: "Powerful Charge" }, description: { ptBR: "+2F e -2P se oponente a mais de 4\". Custa 6(P.A).", en: "+2F and -2P if opponent more than 4\" away. Costs 6 A.P." }, paCost: 6 },
      {
        name: { ptBR: "Pastor de Almas", en: "Soul Shepherd" },
        description: {
          ptBR: "Ao usar Manusear, pode mover o alvo 3\" em vez de 2\". Se o alvo for movido para terreno perigoso, queda ou obstáculo, sofre 1 dano adicional. Ao usar Derrubar, o alvo também perde 1 P.A no próximo turno.",
          en: "When using Maneuver, can move the target 3\" instead of 2\". If the target is moved to dangerous terrain, a fall, or obstacle, they take 1 additional damage. When using Knockdown, the target also loses 1 A.P. next turn.",
        },
      },
    ],
  },
  {
    id: "halberd-arrastador",
    name: { ptBR: "Alabarda do Arrastador", en: "Halberd of the Dragger" },
    cost: 75,
    category: "weapon",
    weaponType: "halberd",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-1", range: "2" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma alabarda mágica que puxa inimigos para perto.", en: "A magical halberd that pulls enemies closer." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Custa 4(PA).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Manusear", en: "Maneuver" }, description: { ptBR: "Puxa ou empurra entidade até 2\". Custa 5(PA).", en: "Pull or push entity up to 2\". Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Derrubar", en: "Knockdown" }, description: { ptBR: "Derruba oponente. Causa 1 dano, -1P. Custa 6(PA).", en: "Knocks down opponent. Deals 1 damage, -1P. Costs 6 A.P." }, paCost: 6 },
      { name: { ptBR: "Investida Poderosa", en: "Powerful Charge" }, description: { ptBR: "+2F e -2P se oponente a mais de 4\". Custa 6(P.A).", en: "+2F and -2P if opponent more than 4\" away. Costs 6 A.P." }, paCost: 6 },
      {
        name: { ptBR: "Arrastador", en: "Dragger" },
        description: {
          ptBR: "Ao causar dano, você pode puxar o inimigo 1\" em sua direção. Se o alvo estiver derrubado, pode puxar 2\".",
          en: "When dealing damage, you can pull the enemy 1\" toward you. If the target is knocked down, you can pull 2\".",
        },
      },
    ],
  },

  // --- Magical Hammers (1H) ---
  {
    id: "hammer-gravidade",
    name: { ptBR: "Martelo da Gravidade", en: "Gravity Hammer" },
    cost: 75,
    category: "weapon",
    weaponType: "hammer",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-1", range: "-" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um martelo mágico que desacelera e derruba inimigos.", en: "A magical hammer that slows and knocks down enemies." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Custa 3(PA).", en: "Costs 3 A.P." }, paCost: 3 },
      {
        name: { ptBR: "Gravidade", en: "Gravity" },
        description: {
          ptBR: "Ao causar dano, o alvo sofre –1 movimento até o próximo turno. Se ele já estiver com movimento reduzido, fica derrubado.",
          en: "When dealing damage, the target suffers -1 movement until next turn. If already movement-reduced, they are knocked down.",
        },
      },
    ],
  },
  {
    id: "hammer-eco-impacto",
    name: { ptBR: "Martelo do Eco de Impacto", en: "Echo of Impact Hammer" },
    cost: 75,
    category: "weapon",
    weaponType: "hammer",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-1", range: "-" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um martelo mágico cujos golpes ecoam com poder destrutivo.", en: "A magical hammer whose blows echo with destructive power." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "Custa 3(PA).", en: "Costs 3 A.P." }, paCost: 3 },
      {
        name: { ptBR: "Eco de Impacto", en: "Echo of Impact" },
        description: {
          ptBR: "Ao causar dano, role 1d6. Resultado 5 ou 6: o inimigo sofre 1 dano adicional. Resultado 6: o inimigo também fica atordoado.",
          en: "When dealing damage, roll 1d6. Result 5 or 6: the enemy suffers 1 additional damage. Result 6: the enemy is also stunned.",
        },
      },
    ],
  },

  // --- Magical Hammers (2H) ---
  {
    id: "hammer-esmagador-titas",
    name: { ptBR: "Esmagador dos Titãs", en: "Titan Crusher" },
    cost: 75,
    category: "weapon",
    weaponType: "hammer",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "2", strength: "+1", penetration: "-3", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um martelo titânico cujos golpes geram ondas de choque.", en: "A titanic hammer whose blows generate shockwaves." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "2 de dano. Custa 5(PA).", en: "2 damage. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Atordoar", en: "Stun" }, description: { ptBR: "Atordoa o inimigo, -1F e -1P adicional. 2 de dano. Custa 6(P.A).", en: "Stuns enemy, -1F and additional -1P. 2 damage. Costs 6 A.P." }, paCost: 6 },
      { name: { ptBR: "Varrer", en: "Sweep" }, description: { ptBR: "Até 3 oponentes, empurra 2\". 2 de dano, +1F, -1P. Custa 7(PA).", en: "Up to 3 opponents, pushes 2\". 2 damage, +1F, -1P. Costs 7 A.P." }, paCost: 7 },
      {
        name: { ptBR: "Esmagador", en: "Crusher" },
        description: {
          ptBR: "Ao causar dano, todos inimigos a 1\" do alvo fazem teste de força. Em falha, são empurrados 1\" e sofrem 1 dano (esse dano ignora armadura e acerta automaticamente, defesa mística pode ser usada). Se você matar um inimigo, inimigos adjacentes sofrem –1 moral até o fim do turno.",
          en: "When dealing damage, all enemies within 1\" of the target make a strength test. On failure, they are pushed 1\" and suffer 1 damage (this damage ignores armor and auto-hits, mystic defense can be used). If you kill an enemy, adjacent enemies suffer -1 morale until end of turn.",
        },
      },
    ],
  },
  {
    id: "hammer-colosso",
    name: { ptBR: "Martelo do Colosso", en: "Colossus Hammer" },
    cost: 75,
    category: "weapon",
    weaponType: "hammer",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "2", strength: "+1", penetration: "-3", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um martelo colossal que ganha poder com impulso.", en: "A colossal hammer that gains power with momentum." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "2 de dano. Custa 5(PA).", en: "2 damage. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Atordoar", en: "Stun" }, description: { ptBR: "2 de dano, atordoa. Custa 6(P.A).", en: "2 damage, stuns. Costs 6 A.P." }, paCost: 6 },
      { name: { ptBR: "Varrer", en: "Sweep" }, description: { ptBR: "Até 3 oponentes. 2 dano. Custa 7(PA).", en: "Up to 3 opponents. 2 damage. Costs 7 A.P." }, paCost: 7 },
      {
        name: { ptBR: "Colosso", en: "Colossus" },
        description: {
          ptBR: "Se você se mover antes de atacar, o ataque recebe +2 força, mas custa +1 P.A adicional.",
          en: "If you move before attacking, the attack gains +2 strength but costs +1 additional A.P.",
        },
      },
    ],
  },

  // --- Magical Cleavers (2H) ---
  {
    id: "cleaver-carrasco",
    name: { ptBR: "Cutelo do Carrasco", en: "Executioner's Cleaver" },
    cost: 75,
    category: "weapon",
    weaponType: "cleaver",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+2", penetration: "-1", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um cutelo mágico que se alimenta do sofrimento dos inimigos.", en: "A magical cleaver that feeds on enemy suffering." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "1 dano + sangrar. Custo: 4(P.A).", en: "1 damage + bleed. Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Executar", en: "Execute" }, description: { ptBR: "Se alvo com ⅓ HP, 2 de dano + sangrar. Custo: 5(P.A).", en: "If target at ⅓ HP, 2 damage + bleed. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Carrasco", en: "Executioner" },
        description: {
          ptBR: "Inimigos sangrando sofrem 1 dano extra no início da ativação. Se usar Executar e matar o alvo, recupere 2 P.A.",
          en: "Bleeding enemies suffer 1 extra damage at the start of activation. If you use Execute and kill the target, recover 2 A.P.",
        },
      },
    ],
  },
  {
    id: "cleaver-acougueiro",
    name: { ptBR: "Cutelo do Açougueiro Insaciável", en: "Insatiable Butcher's Cleaver" },
    cost: 75,
    category: "weapon",
    weaponType: "cleaver",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+2", penetration: "-1", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um cutelo mágico que cura seu portador com o sangue dos inimigos.", en: "A magical cleaver that heals its bearer with enemy blood." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "1 dano + sangrar. Custo: 4(P.A).", en: "1 damage + bleed. Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Executar", en: "Execute" }, description: { ptBR: "Se alvo com ⅓ HP, 2 de dano + sangrar. Custo: 5(P.A).", en: "If target at ⅓ HP, 2 damage + bleed. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Açougueiro Insaciável", en: "Insatiable Butcher" },
        description: {
          ptBR: "Quando um inimigo sangrando morre a até 2\" de você, recupera 1 ponto de vida.",
          en: "When a bleeding enemy dies within 2\" of you, recover 1 hit point.",
        },
      },
    ],
  },

  // --- Magical Flails (1H) ---
  {
    id: "flail-caos",
    name: { ptBR: "Mangual do Caos", en: "Flail of Chaos" },
    cost: 50,
    category: "weapon",
    weaponType: "flail",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-", range: "-" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um mangual caótico cujos efeitos mudam a cada golpe.", en: "A chaotic flail whose effects change with each strike." },
    specialRules: { ptBR: "Ignora o bônus de armadura que um escudo concede.", en: "Ignores shield armor bonus." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "1 de dano. Atordoa em crítico. Custo: 3(P.A).", en: "1 damage. Stuns on critical. Costs 3 A.P." }, paCost: 3 },
      { name: { ptBR: "Caçar a Cabeça", en: "Headhunter" }, description: { ptBR: "-1 para acertar, +1F adicional e -1P se acertar. Custo: 3(P.A).", en: "-1 to hit, +1F and -1P if hit. Costs 3 A.P." }, paCost: 3 },
      {
        name: { ptBR: "Caos", en: "Chaos" },
        description: {
          ptBR: "Antes de atacar role 1d3: 1 → ataque recebe +1 dano; 2 → ataque recebe +1 força; 3 → ataque recebe –2 penetração. Em crítico aplique Atordoar + Derrubar.",
          en: "Before attacking, roll 1d3: 1 → attack gets +1 damage; 2 → attack gets +1 strength; 3 → attack gets -2 penetration. On critical, apply Stun + Knockdown.",
        },
      },
    ],
  },
  {
    id: "flail-desorientacao",
    name: { ptBR: "Mangual da Desorientação", en: "Flail of Disorientation" },
    cost: 50,
    category: "weapon",
    weaponType: "flail",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "1", strength: "+1", penetration: "-", range: "-" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um mangual mágico que desorienta inimigos.", en: "A magical flail that disorients enemies." },
    specialRules: { ptBR: "Ignora o bônus de armadura que um escudo concede.", en: "Ignores shield armor bonus." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "1 de dano. Atordoa em crítico. Custo: 3(P.A).", en: "1 damage. Stuns on critical. Costs 3 A.P." }, paCost: 3 },
      { name: { ptBR: "Caçar a Cabeça", en: "Headhunter" }, description: { ptBR: "-1 para acertar, +1F e -1P se acertar. Custo: 3(P.A).", en: "-1 to hit, +1F and -1P if hit. Costs 3 A.P." }, paCost: 3 },
      {
        name: { ptBR: "Desorientação", en: "Disorientation" },
        description: {
          ptBR: "Ao causar dano, o alvo sofre –1 para acertar até o próximo turno. Em crítico, também sofre –1 movimento.",
          en: "When dealing damage, the target suffers -1 to hit until next turn. On a critical, also suffers -1 movement.",
        },
      },
    ],
  },

  // --- Magical Flails (2H) ---
  {
    id: "flail-ruina",
    name: { ptBR: "Mangual da Ruína", en: "Flail of Ruin" },
    cost: 75,
    category: "weapon",
    weaponType: "flail",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "d3", strength: "+2", penetration: "-", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um mangual devastador cujos golpes atravessam inimigos.", en: "A devastating flail whose blows pass through enemies." },
    specialRules: { ptBR: "Ignora o bônus de armadura que o escudo concede.", en: "Ignores shield armor bonus." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "D3 de dano. Atordoa em crítico. Custo: 5(P.A).", en: "D3 damage. Stuns on critical. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Caçar Cabeça", en: "Headhunter" }, description: { ptBR: "-1 para acertar, +1F e -1P. Custo: 5(P.A).", en: "-1 to hit, +1F and -1P. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Ruína", en: "Ruin" },
        description: {
          ptBR: "Ao rolar 3 no dano (d3), o ataque atravessa o alvo e pode atingir um inimigo perto dele também. Veja se tem algum modelo a 3\" do modelo que está atingindo, pode ter esse modelo como alvo dessa habilidade.",
          en: "When rolling 3 on damage (d3), the attack passes through the target and can also hit an enemy near them. Check if any model is within 3\" of the target — that model can be targeted by this ability.",
        },
      },
    ],
  },
  {
    id: "flail-devastacao-giratoria",
    name: { ptBR: "Mangual da Devastação Giratória", en: "Flail of Spinning Devastation" },
    cost: 75,
    category: "weapon",
    weaponType: "flail",
    handSize: "2H",
    weaponRange: "melee",
    weaponStats: { damage: "d3", strength: "+2", penetration: "-", range: "1 polegada" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um mangual giratório que ganha poder com o movimento.", en: "A spinning flail that gains power with movement." },
    specialRules: { ptBR: "Ignora o bônus de armadura que o escudo concede.", en: "Ignores shield armor bonus." },
    abilities: [
      { name: { ptBR: "Ataque Básico", en: "Basic Attack" }, description: { ptBR: "D3 de dano. Atordoa em crítico. Custo: 5(P.A).", en: "D3 damage. Stuns on critical. Costs 5 A.P." }, paCost: 5 },
      { name: { ptBR: "Caçar Cabeça", en: "Headhunter" }, description: { ptBR: "-1 para acertar, +1F e -1P. Custo: 5(P.A).", en: "-1 to hit, +1F and -1P. Costs 5 A.P." }, paCost: 5 },
      {
        name: { ptBR: "Devastação Giratória", en: "Spinning Devastation" },
        description: {
          ptBR: "Se fizer esse ataque após se mexer pelo menos 3\" seu ataque ganha +1 dano e bônus de -1P. Esse ataque se conseguir um crítico atordoa o alvo.",
          en: "If you make this attack after moving at least 3\", your attack gains +1 damage and -1P bonus. If this attack scores a critical, it stuns the target.",
        },
      },
    ],
  },

  // --- Magical Javelins ---
  {
    id: "javelin-marca-arcana",
    name: { ptBR: "Dardo da Marca Arcana", en: "Dart of the Arcane Mark" },
    cost: 50,
    category: "weapon",
    weaponType: "javelin",
    handSize: "1H",
    weaponRange: "both",
    weaponStats: { damage: "1", strength: "ver condição", penetration: "ver condição", range: "14" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um dardo mágico que marca alvos para acertos críticos.", en: "A magical dart that marks targets for critical hits." },
    specialRules: { ptBR: "+1F e -1P se o alvo estiver em alcance curto.", en: "+1F and -1P at short range." },
    abilities: [
      { name: { ptBR: "Jogar Dardo", en: "Throw Dart" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Ataque Corpo a Corpo", en: "Melee Attack" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      {
        name: { ptBR: "Marca Arcana", en: "Arcane Mark" },
        description: {
          ptBR: "Se acertar, o alvo fica marcado até o final do turno. Ataques contra ele recebem +1 para crítico.",
          en: "If you hit, the target is marked until end of turn. Attacks against them gain +1 to critical.",
        },
      },
    ],
  },
  {
    id: "javelin-deslocamento",
    name: { ptBR: "Dardo do Deslocamento", en: "Displacement Dart" },
    cost: 50,
    category: "weapon",
    weaponType: "javelin",
    handSize: "1H",
    weaponRange: "both",
    weaponStats: { damage: "1", strength: "ver condição", penetration: "ver condição", range: "14" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um dardo mágico que desloca inimigos com força arcana.", en: "A magical dart that displaces enemies with arcane force." },
    specialRules: { ptBR: "+1F e -1P se o alvo estiver em alcance curto.", en: "+1F and -1P at short range." },
    abilities: [
      { name: { ptBR: "Jogar Dardo", en: "Throw Dart" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Ataque Corpo a Corpo", en: "Melee Attack" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      {
        name: { ptBR: "Deslocamento", en: "Displacement" },
        description: {
          ptBR: "Ao acertar, você pode empurrar o alvo 3\" em qualquer direção ou puxá-lo 3\" em sua direção. Se colidir com obstáculo, parede ou outro modelo, sofre 1 dano adicional. Se puxar o alvo, seu próximo ataque corpo a corpo contra ele recebe +1 para acertar.",
          en: "On hit, you can push the target 3\" in any direction or pull them 3\" toward you. If they collide with an obstacle, wall, or another model, they take 1 additional damage. If you pull the target, your next melee attack against them gets +1 to hit.",
        },
      },
    ],
  },

  // --- Magical Crossbows ---
  {
    id: "crossbow-aprisionadora",
    name: { ptBR: "Besta Aprisionadora", en: "Imprisoning Crossbow" },
    cost: 70,
    category: "weapon",
    weaponType: "crossbow",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "1", strength: "4", penetration: "-2", range: "20" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma besta mágica que aprisiona alvos no chão.", en: "A magical crossbow that pins targets to the ground." },
    specialRules: { ptBR: "Deve ser recarregada após cada tiro. Não pode ser usada em combate corpo a corpo.", en: "Must reload after each shot. Cannot be used in melee." },
    abilities: [
      { name: { ptBR: "Atirar", en: "Shoot" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Prender no Lugar", en: "Pin Down" }, description: { ptBR: "Imobiliza por um turno. -1P somente. Custo: 4(P.A).", en: "Immobilizes for one turn. -1P only. Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Carregar", en: "Reload" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      {
        name: { ptBR: "Aprisionar", en: "Imprison" },
        description: {
          ptBR: "Ao acertar, o alvo fica preso ao chão. Para se mover deve gastar +2 P.A ou passar teste de força. Se falhar, permanece imóvel.",
          en: "On hit, the target is pinned to the ground. To move, they must spend +2 A.P. or pass a strength test. On failure, they remain immobile.",
        },
      },
    ],
  },
  {
    id: "crossbow-cacada-implacavel",
    name: { ptBR: "Besta da Caçada Implacável", en: "Crossbow of the Relentless Hunt" },
    cost: 70,
    category: "weapon",
    weaponType: "crossbow",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "1", strength: "4", penetration: "-2", range: "20" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Uma besta mágica devastadora contra alvos resistentes.", en: "A magical crossbow devastating against resistant targets." },
    specialRules: { ptBR: "Deve ser recarregada após cada tiro. Não pode ser usada em combate corpo a corpo.", en: "Must reload after each shot. Cannot be used in melee." },
    abilities: [
      { name: { ptBR: "Atirar", en: "Shoot" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Prender no Lugar", en: "Pin Down" }, description: { ptBR: "Imobiliza por um turno. Custo: 4(P.A).", en: "Immobilizes for one turn. Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Carregar", en: "Reload" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      {
        name: { ptBR: "Caçada Implacável", en: "Relentless Hunt" },
        description: {
          ptBR: "Se o alvo tiver mais de 5 de resistência, ganhe mais +1 de dano contra.",
          en: "If the target has more than 5 resilience, gain +1 damage against them.",
        },
      },
    ],
  },

  // --- Magical Bows ---
  {
    id: "bow-fantasma",
    name: { ptBR: "Arco do Fantasma", en: "Ghost Bow" },
    cost: 60,
    category: "weapon",
    weaponType: "war-bow",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "20" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um arco mágico cujas flechas ignoram cobertura e podem atravessar armaduras.", en: "A magical bow whose arrows ignore cover and can pierce through armor." },
    specialRules: { ptBR: "Não pode ser usado em combate corpo a corpo.", en: "Cannot be used in melee." },
    abilities: [
      { name: { ptBR: "Atirar Arco", en: "Shoot Bow" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Tiro Certeiro", en: "Precise Shot" }, description: { ptBR: "-2P e +1 crítico. Custa 8(P.A).", en: "-2P and +1 critical. Costs 8 A.P." }, paCost: 8 },
      {
        name: { ptBR: "Fantasma", en: "Ghost" },
        description: {
          ptBR: "Ataques ignoram cobertura. Em um acerto crítico, o ataque ignora a armadura do alvo.",
          en: "Attacks ignore cover. On a critical hit, the attack ignores the target's armor.",
        },
      },
    ],
  },
  {
    id: "bow-sombras",
    name: { ptBR: "Arco das Sombras", en: "Shadow Bow" },
    cost: 60,
    category: "weapon",
    weaponType: "war-bow",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "1", strength: "-", penetration: "-1", range: "20" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um arco mágico que funciona melhor quando o atirador está em cobertura.", en: "A magical bow that works best when the shooter is in cover." },
    specialRules: { ptBR: "Não pode ser usado em combate corpo a corpo.", en: "Cannot be used in melee." },
    abilities: [
      { name: { ptBR: "Atirar Arco", en: "Shoot Bow" }, description: { ptBR: "Custo: 4(P.A).", en: "Costs 4 A.P." }, paCost: 4 },
      { name: { ptBR: "Tiro Certeiro", en: "Precise Shot" }, description: { ptBR: "-2P e +1 crítico. Custa 8(P.A).", en: "-2P and +1 critical. Costs 8 A.P." }, paCost: 8 },
      {
        name: { ptBR: "Sombras", en: "Shadows" },
        description: {
          ptBR: "Se estiver atrás de cobertura, pode rolar novamente o dado de tiro falho, uma vez por ataque.",
          en: "If behind cover, you can re-roll a failed shooting die once per attack.",
        },
      },
    ],
  },

  // --- Magical Muskets ---
  {
    id: "musket-trovao-negro",
    name: { ptBR: "Mosquete do Trovão Negro", en: "Black Thunder Musket" },
    cost: 95,
    category: "weapon",
    weaponType: "musket",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "d3", strength: "5", penetration: "-2", range: "25" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um mosquete mágico cujos disparos trovejam e aterrorizam inimigos.", en: "A magical musket whose shots thunder and terrorize enemies." },
    specialRules: { ptBR: "Não pode ser usado em combate corpo a corpo. Precisa recarregar.", en: "Cannot be used in melee. Must reload." },
    abilities: [
      { name: { ptBR: "Atirar", en: "Shoot" }, description: { ptBR: "Custo: 6(P.A).", en: "Costs 6 A.P." }, paCost: 6 },
      { name: { ptBR: "Carregar", en: "Reload" }, description: { ptBR: "Custo: 2(P.A).", en: "Costs 2 A.P." }, paCost: 2 },
      {
        name: { ptBR: "Trovão Negro", en: "Black Thunder" },
        description: {
          ptBR: "Ao disparar, inimigos a 3\" do alvo fazem teste de liderança. Em falha sofrem –1 para acertar até o próximo turno. Se o dano for 3 (d3), o alvo fica derrubado.",
          en: "When firing, enemies within 3\" of the target make a leadership test. On failure, they suffer -1 to hit until next turn. If the damage roll is 3 (d3), the target is knocked down.",
        },
      },
    ],
  },
  {
    id: "musket-estilhaco",
    name: { ptBR: "Mosquete do Estilhaço", en: "Shrapnel Musket" },
    cost: 95,
    category: "weapon",
    weaponType: "musket",
    handSize: "2H",
    weaponRange: "ranged",
    weaponStats: { damage: "d3", strength: "5", penetration: "-2", range: "25" },
    isMagical: true,
    isShield: false,
    description: { ptBR: "Um mosquete mágico cujos projéteis explodem em estilhaços.", en: "A magical musket whose projectiles explode into shrapnel." },
    specialRules: { ptBR: "Não pode ser usado em combate corpo a corpo. Precisa recarregar.", en: "Cannot be used in melee. Must reload." },
    abilities: [
      { name: { ptBR: "Atirar", en: "Shoot" }, description: { ptBR: "Custo: 6(P.A).", en: "Costs 6 A.P." }, paCost: 6 },
      { name: { ptBR: "Carregar", en: "Reload" }, description: { ptBR: "Custo: 2(P.A).", en: "Costs 2 A.P." }, paCost: 2 },
      {
        name: { ptBR: "Estilhaço", en: "Shrapnel" },
        description: {
          ptBR: "Ao causar dano, todos inimigos a 2\" do alvo sofrem 1 dano. Esse ataque acerta automaticamente e fere automaticamente, faça um rolamento de defesa.",
          en: "When dealing damage, all enemies within 2\" of the target suffer 1 damage. This attack auto-hits and auto-wounds — make a defense roll.",
        },
      },
    ],
  },

  // --- Magical Shields ---
  {
    id: "shield-desafiador",
    name: { ptBR: "Escudo do Desafiador", en: "Challenger's Shield" },
    cost: 50,
    category: "weapon",
    weaponType: "shield",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "-", strength: "-", penetration: "-", range: "-" },
    isMagical: true,
    isShield: true,
    description: { ptBR: "Um escudo mágico que força múltiplos inimigos a enfrentar seu portador.", en: "A magical shield that forces multiple enemies to face its bearer." },
    abilities: [
      {
        name: { ptBR: "Ameaçar", en: "Threaten" },
        description: {
          ptBR: "Force um inimigo modelo a fazer um teste de liderança, se falhar é obrigado a investir em você. Custo: 4(P.A).",
          en: "Force an enemy model to make a leadership test. On failure, they must charge you. Costs 4 A.P.",
        },
        paCost: 4,
      },
      {
        name: { ptBR: "Desafiador", en: "Challenger" },
        description: {
          ptBR: "Ao usar Ameaçar, todos inimigos dentro da liderança devem testar. Se 2 ou mais falharem, você ganha +1 armadura até o próximo turno.",
          en: "When using Threaten, all enemies within leadership range must test. If 2 or more fail, you gain +1 armor until next turn.",
        },
      },
    ],
  },
  {
    id: "shield-espinho",
    name: { ptBR: "Escudo de Espinho", en: "Thorn Shield" },
    cost: 50,
    category: "weapon",
    weaponType: "shield",
    handSize: "1H",
    weaponRange: "melee",
    weaponStats: { damage: "-", strength: "-", penetration: "-", range: "-" },
    isMagical: true,
    isShield: true,
    description: { ptBR: "Um escudo coberto de espinhos que fere quem o ataca.", en: "A thorn-covered shield that hurts those who attack it." },
    abilities: [
      {
        name: { ptBR: "Ameaçar", en: "Threaten" },
        description: { ptBR: "Force inimigo a fazer teste de liderança. Custo: 4(P.A).", en: "Force enemy to make leadership test. Costs 4 A.P." },
        paCost: 4,
      },
      {
        name: { ptBR: "Espinhos", en: "Thorns" },
        description: {
          ptBR: "Se um inimigo investir em você ou errar um ataque (na hora de fazer o rolamento de acerto) você dá um ataque com seu escudo, usando sua força e -1P que dá 1 de dano.",
          en: "If an enemy charges you or misses an attack (on the hit roll), you make a shield attack using your strength and -1P dealing 1 damage.",
        },
      },
    ],
  },
];

export function getWeaponById(id: string): Weapon | undefined {
  return weapons.find((w) => w.id === id);
}

export function getBasicWeapons(): Weapon[] {
  return weapons.filter((w) => !w.isMagical);
}

export function getMagicalWeapons(): Weapon[] {
  return weapons.filter((w) => w.isMagical);
}
