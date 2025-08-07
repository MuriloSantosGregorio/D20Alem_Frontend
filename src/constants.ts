// constants.ts

// Define the Ability interface
interface Ability {
  name: string;
  description: string;
}

// Define the Class interface
// Ability represents a class ability or feature
interface Ability {
  name: string; // Name of the ability
  description: string; // Description of the ability
}

// Class represents a playable class with its attributes
interface Class {
  name: string; // Name of the class
  initialPV: number; // Initial hit points (Pontos de Vida)
  pvPerLevel: string; // Hit points per level (e.g., "1d10 + Constituição")
  pmPerLevel: number; // Magic points (Pontos de Magia) per level
  proficiencies: string[]; // List of proficiencies (e.g., weapons, armor)
  expertises: string[]; // List of available expertises (skills)
  selectableExpertises: number; // Number of expertises the player can choose
  fixedExpertises: string[]; // Fixed expertises for the class
  abilities: Ability[]; // List of class abilities
  image: string; // URL of the class image
}

// Define the Race interface
interface Bonus {
  attribute: string;
  value: number;
}

interface Trait {
  name: string;
  description: string;
  isModular?: boolean; // Optional, for modular traits
  options?: string[]; // Optional, for modular trait options
}

interface Race {
  name: string;
  image: string;
  bonuses: Bonus[];
  traits: Trait[];
  bonusSelection?: {
    points: number;
    attributes: string[];
    increment?: { attribute: string; value: number };
  };
  modularAttributes?: {
    points: number; // Total points to allocate
    attributes: string[]; // Attributes that can receive points
    increment?: { attribute: string; value: number }; // Optional increment
  };
  selectedModularTraits?: Record<string, string[]>; // Optional, for player choices
}

//Define the Background Interface
interface Background {
  name: string;
  description: string;
  skills: string[];
  powers: string[];
  items: string[]; // New property for items gained
}

// Define the God interface
interface God {
  name: string;
  description: string;
  beliefsAndGoals: string; // Describes the god's beliefs and goals
  sacredSymbol: string; // Describes the god's sacred symbol
  energyType: 'positive' | 'negative' | 'any'; // Type of energy the god channels
  favoriteWeapon: string; // The god's favorite weapon
  obligationsAndRestrictions: string; // Obligations and restrictions for followers
  devotedRaces: string[]; // List of races that can be devoted to the god
  devotedClasses: string[]; // List of classes that can be devoted to the god
  powers: Power[]; // List of powers granted by the god
}

interface Power {
  name: string;
  description: string;
}

// Races data
  export const races: Race[] = [
    {
      name: 'Elfo',
      image: 'https://via.placeholder.com/300',
      bonuses: [
        { attribute: 'Inteligência', value: 2 },
        { attribute: 'Destreza', value: 1 },
        { attribute: 'Constituição', value: -1 },
      ],
      traits: [
        { name: 'Graça de Glórienn', description: 'Seu deslocamento é 12m (em vez de 9m).' },
        { name: 'Sangue Mágico', description: 'Você recebe +1 ponto de mana por nível.' },
        { name: 'Sentidos Élficos', description: 'Você recebe visão na penumbra e +2 em Misticismo e Percepção.' },
      ],
    },
    {
      name: 'Lefou',
      image: 'https://via.placeholder.com/300',
      bonuses: [
        { attribute: 'Charisma', value: -1 },
      ],
      traits: [
        {
          name: 'Cria da Tormenta',
          description: 'Você é uma criatura do tipo monstro e recebe +5 em testes de resistência contra efeitos causados por lefeu e pela Tormenta.',
        },
        {
          name: ' Deformidade',
          description: 'Todo lefou possui defeitos físicos que, embora desagradáveis, conferem certas vantagens. Você recebe +2 em duas perícias a sua escolha. Cada um desses bônus conta como um poder da Tormenta (exceto para perda de Carisma). Você pode trocar um desses bônus por um poder da Tormenta a sua escolha (ele também não conta para perda de Carisma).'
        }
      ],
      bonusSelection: {
        points: 3,
        attributes: ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom'],
        increment: { attribute: '', value: 1 },
      },
    },  
    {
      name: 'Medusa',
      image: 'https://via.placeholder.com/300',
      bonuses: [
        { attribute: 'Destreza', value: 2 },
        { attribute: 'Carisma', value: 1 },
      ],
      traits: [
        { name: ' Cria de Megalokk', description: 'Você é uma criatura do tipo monstro e recebe visão no escuro.' },
        { name: 'Natureza Venenosa', description: 'Você recebe resistência a veneno +5 e pode gastar uma ação de movimento e 1 PM para envenenar uma arma que esteja usando. A arma causa perda de 1d12 pontos de vida. O veneno dura até você acertar um ataque ou até o fim da cena (o que acontecer primeiro). Veneno.' },
        { name: 'Olhar Atordoante', description: 'Você pode gastar uma ação de movimento e 1 PM para forçar uma criatura em alcance curto a fazer um teste de Fortitude (CD Car). Se a criatura falhar, fica atordoada por uma rodada (apenas uma vez por cena).' },
      ],
    },
    {
      name: 'Humano',
      image: 'https://via.placeholder.com/300',
      bonuses: [
        { attribute: 'Todos os atributos', value: 1 },
        { attribute: 'Carisma', value: 2 },
      ],
      traits: [
        { name: 'Adaptabilidade', description: '+1 em todos os atributos.' },
        { name: 'Carisma', description: '+2 de carisma.' },
      ],
    },
    {
      name: 'Orc',
      image: 'https://via.placeholder.com/300',
      bonuses: [
        { attribute: 'Força', value: 2 },
        { attribute: 'Constituição', value: 1 },
      ],
      traits: [
        { name: 'Fúria', description: '+2 de força em situações de combate.' },
        { name: 'Regeneração', description: 'Recupera 1 ponto de vida por turno.' },
        { name: 'Modular Trait 3', description: 'Escolha um poder de combate adicional.', isModular: true },
      ],
    },
    {
      name: 'Half-Elf',
      image: 'https://via.placeholder.com/300',
      bonuses: [
        { attribute: 'Carisma', value: 2 },
      ],
      traits: [
        {
          name: 'Versatilidade',
          description: 'Ganha +1 em dois atributos de sua escolha.',
          isModular: true,
        },
        {
          name: 'Ancestralidade Élfica',
          description: 'Você possui visão no escuro e resistência a encantamentos.',
        },
        {
          name: 'Habilidade Adicional',
          description: 'Escolha uma proficiência adicional de sua escolha.',
          isModular: true,
        },
      ],
      selectedModularTraits: {
        Versatilidade: ['Destreza', 'Inteligência'], // Player's choices
        HabilidadeAdicional: ['Percepção'], // Player's choice
      },
    },
  ];

// Classes data
export const classes: Class[] = [
  {
    name: 'Guerreiro',
    initialPV: 12,
    pvPerLevel: '1d10 + Constituição',
    pmPerLevel: 0,
    proficiencies: ['Armaduras Pesadas', 'Escudos', 'Armas Simples', 'Armas Marciais'],
    expertises: ['Atletismo', 'Intimidação', 'Percepção', 'Sobrevivência'],
    selectableExpertises: 2,
    fixedExpertises: ['Combate Defensivo', 'Foco em Batalha'],
    abilities: [
      { name: 'Ataque Poderoso', description: 'Ataques causam dano adicional igual ao nível.' },
      { name: 'Defesa Elevada', description: '+2 de defesa quando usando armadura pesada.' },
    ],
    image: 'https://example.com/images/guerreiro.jpg',
  },
  {
    name: 'Mago',
    initialPV: 6,
    pvPerLevel: '1d6 + Constituição',
    pmPerLevel: 4,
    proficiencies: ['Armas Simples', 'Varinhas'],
    expertises: ['Arcanismo', 'História', 'Investigação', 'Religião'],
    selectableExpertises: 2,
    fixedExpertises: ['Conhecimento Mágico', 'Resistência Mágica'],
    abilities: [
      { name: 'Magia Arcana', description: 'Pode lançar magias arcanas de nível 1 a 3.' },
      { name: 'Inteligência', description: '+2 de inteligência para cálculos de magia.' },
    ],
    image: 'https://example.com/images/mago.jpg',
  },
];

// Backgrounds data
export const backgrounds: Background[] = [
  {
    name: 'Acólito',
    description: 'Neste mundo agraciado com tantos deuses e igrejas, muitos ingressam cedo em alguma ordem religiosa — o que, dependendo de quem é seu deus padroeiro, pode ser motivo de admiração ou repulsa. Talvez você tenha ouvido o chamado da fé, seguiu a tradição espiritual de sua família, ou apenas foi abandonado quando pequeno às portas de um templo ou mosteiro. Tenha ou não se tornado um devoto, suas lembranças são carregadas de orações, evangelhos e outros ensinamentos.',
    skills: ['Cura', 'Religião', 'Vontade'],
    powers: ['Medicina', 'Membro da Igreja', 'Vontade de Ferro'],
    items: ['Símbolo sagrado', 'Traje de sacerdote.'], // Items gained
  },
  {
    name: 'Eremita',
    description: 'Você passou anos isolado, estudando ou meditando em um local remoto.',
    skills: ['Meditação', 'Sobrevivência'],
    powers: ['Conhecimento Arcano', 'Foco Interior'],
    items: ['Livro Antigo', 'Cajado Simples', 'Ervas Medicinais'], // Items gained
  },
  {
    name: 'Mercenário',
    description: 'Você lutou em muitas batalhas, ganhando experiência em combate e estratégia.',
    skills: ['Combate', 'Estratégia'],
    powers: ['Resistência', 'Táticas de Batalha'],
    items: ['Espada Afiada', 'Armadura Usada', 'Kit de Reparo'], // Items gained
  },
];

// Gods data
export const gods: God[] = [
  {
    name: 'Oceano',
    description: ' Nestes tempos de grande tumulto no plano divino, em meio a deuses caindo e ascendendo, o Deus dos Mares está entre os poucos ainda imutáveis. Sua época de fúria, quando arrasava civilizações inteiras, foi quase esquecida. Hoje o Oceano é sereno, pleno em si mesmo, alienado dos conflitos no Panteão — acha os outros deuses mesquinhos, disputando ninharias, frente à vastidão de seus domínios. Ainda assim, recebe preces de marinheiros, piratas e povos marinhos, orando por sua tranquilidade, rogando que suas tempestades sejam breves.',
    beliefsAndGoals: 'Reverenciar os mares, o oceano e os seres que ali habitam. Promover harmonia entre o oceano e o mundo seco. Proteger os seres marinhos, mas também os seres do mundo seco que se aventuram sobre as ondas. Demandar devido respeito ao mar e seu poder.',
    sacredSymbol: 'Uma concha.',
    energyType: 'any',
    favoriteWeapon: 'Tridente.',
    obligationsAndRestrictions: 'As únicas armas permitidas para devotos do Oceano são a azagaia, a lança, o tridente e a rede. Podem usar apenas armaduras leves. O devoto também não pode se manter afastado do oceano por mais de um mês.As únicas armas permitidas para devotos do Oceano são a azagaia, a lança, o tridente e a rede. Podem usar apenas armaduras leves. O devoto também não pode se manter afastado do oceano por mais de um mês.',
    devotedRaces: ['Humanos', 'Elfos', 'Anões'],
    devotedClasses: ['Clérigo', 'Paladino', 'Druida'],
    powers: [
      { name: 'Anfíbio', description: 'Você pode respirar embaixo d’água e adquire deslocamento de natação igual a seu deslocamento terrestre.' },
      { name: 'Arsenal das Profundezas', description: 'Você recebe +2 nas rolagens de dano com azagaias, lanças e tridentes e seu multiplicador de crítico com essas armas aumenta em +1.' },
      { name: 'Mestre dos Mares', description: 'Você pode falar com animais aquáticos (como o efeito da magia Voz Divina) e aprende e pode lançar Acalmar Animal, mas só contra criaturas aquáticas. Caso aprenda novamente essa magia, seu custo diminui em –1 PM. e' },
      { name: 'Sopro do Mar', description: 'Você pode gastar uma ação padrão e 1 PM para soprar vento marinho em um cone de 6m. Criaturas na área sofrem 2d6 pontos de dano de frio (Reflexos CD Sab reduz à metade). Você pode aprender Sopro das Uivantes como uma magia divina. Se fizer isso, o custo dela diminui em –1 PM. e' },
    ],
  },
  {
    name: 'Moradin',
    description: 'O deus dos anões, patrono da criação e da proteção.',
    beliefsAndGoals: 'Moradin valoriza a criação, a proteção e a honra, incentivando seus seguidores a construírem e defenderem suas fortalezas.',
    sacredSymbol: 'Uma bigorna cercada por um martelo e um escudo.',
    energyType: 'any',
    favoriteWeapon: 'Martelo de Guerra',
    obligationsAndRestrictions: 'Seus seguidores devem proteger suas terras e honrar seus ancestrais.',
    devotedRaces: ['Anões', 'Humanos'],
    devotedClasses: ['Clérigo', 'Guerreiro', 'Ferreiro'],
    powers: [
      { name: 'Forja Divina', description: 'Cria armas e armaduras com bônus mágicos.' },
      { name: 'Resistência Inabalável', description: 'Concede +2 de constituição a aliados.' },
      { name: 'Proteção dos Ancestrais', description: 'Protege aliados com um escudo mágico.' },
    ],
  },
  {
    name: 'Corellon',
    description: 'O deus dos elfos, patrono da magia e das artes.',
    beliefsAndGoals: 'Corellon busca a beleza, a magia e a expressão artística, incentivando a criatividade e o domínio arcano.',
    sacredSymbol: 'Uma lua crescente com estrelas cintilantes.',
    energyType: 'any',
    favoriteWeapon: 'Arco Élfico',
    obligationsAndRestrictions: 'Seus seguidores devem preservar a magia e a arte, e proteger a natureza.',
    devotedRaces: ['Elfos', 'Meio-Elfos'],
    devotedClasses: ['Mago', 'Bardo', 'Druida'],
    powers: [
      { name: 'Magia Arcana', description: 'Aumenta o poder das magias arcanas em 1d6.' },
      { name: 'Agilidade Élfica', description: 'Concede +2 de destreza a aliados.' },
      { name: 'Inspiração Artística', description: 'Aliados ganham vantagem em testes de carisma.' },
    ],
  },
  {
    name: 'Erythnul',
    description: 'O deus do massacre e da carnificina, temido por sua crueldade.',
    beliefsAndGoals: 'Erythnul promove o caos, a destruição e o medo, recompensando aqueles que espalham o terror.',
    sacredSymbol: 'Uma gota de sangue sobre uma espada quebrada.',
    energyType: 'negative',
    favoriteWeapon: 'Machado de Guerra',
    obligationsAndRestrictions: 'Seus seguidores devem causar medo e destruição, evitando compaixão ou misericórdia.',
    devotedRaces: ['Orcs', 'Tieflings', 'Humanos'],
    devotedClasses: ['Bárbaro', 'Assassino', 'Guerreiro'],
    powers: [
      { name: 'Fúria Sanguinária', description: 'Aumenta o dano causado em 1d8.' },
      { name: 'Medo Divino', description: 'Causa medo em inimigos, reduzindo sua moral.' },
      { name: 'Destruição Total', description: 'Aumenta o dano crítico em 50%.' },
    ],
  },
  {
    name: 'Bahamut',
    description: 'O deus dos dragões, patrono da justiça e da nobreza.',
    beliefsAndGoals: 'Bahamut busca justiça, honra e proteção para os inocentes, combatendo a tirania e a maldade.',
    sacredSymbol: 'Uma estrela de sete pontas representando as sete virtudes.',
    energyType: 'positive',
    favoriteWeapon: 'Espada Longa',
    obligationsAndRestrictions: 'Seus seguidores devem defender os fracos e combater a injustiça.',
    devotedRaces: ['Draconatos', 'Humanos', 'Elfos'],
    devotedClasses: ['Paladino', 'Clérigo', 'Guerreiro'],
    powers: [
      { name: 'Escama de Dragão', description: 'Concede +4 de armadura natural.' },
      { name: 'Sopro de Dragão', description: 'Causa 3d6 de dano elemental em uma área.' },
      { name: 'Presença Majestosa', description: 'Aliados ganham vantagem em testes de sabedoria.' },
    ],
  },
];

// Attribute names
export const ATTRIBUTE_NAMES = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'];

// Point buy costs
export const POINT_BUY_COSTS = [
  { base: -1, cost: -1 }, // Base value of -1 costs -1 point
  { base: 0, cost: 0 },
  { base: 1, cost: 1 },
  { base: 2, cost: 2 },
  { base: 3, cost: 4 },
  { base: 4, cost: 7 },
];

// Total points available for attribute allocation
export const TOTAL_POINTS = 10;

// Descriptions for attributes
export const abilityDescriptions: Record<string, string> = {
  Strength: 'Measures physical power and carrying capacity.',
  Dexterity: 'Measures agility, reflexes, and balance.',
  Constitution: 'Measures health, stamina, and resilience.',
  Intelligence: 'Measures reasoning, memory, and knowledge.',
  Wisdom: 'Measures perception, intuition, and insight.',
  Charisma: 'Measures persuasiveness, personality, and leadership.',
};

// Function to get racial bonuses
export const getRacialBonuses = (race: string): Record<string, number> => {
  switch (race) {
    case 'Elfo':
      return { Dexterity: 2, Intelligence: 1 };
    case 'Anão':
      return { Constitution: 2, Strength: 1 };
    case 'Humano':
      return { Strength: 1, Dexterity: 1, Constitution: 1, Intelligence: 1, Wisdom: 1, Charisma: 1 };
    case 'Orc':
      return { Strength: 2, Constitution: 1 };
    default:
      return {};
  }
};

// Export interfaces for use in other components
export type { Ability, Class, Race, Background, God, Bonus, Trait };