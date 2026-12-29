// client/src/data.ts
var TEAMS = [
  {
    name: "Flamengo",
    short: "FLA",
    group: "A",
    city: "Rio de Janeiro",
    stadium: "Maracanã",
    pos2026: "Campeão (tricampeão)",
    national: "Série A · campeão brasileiro 2026 · Libertadores",
    nationalRating: 1860,
    big: true,
    color: "#c8102e",
    colorText: "#ffffff",
    context: { calendario: 4, foco: 5, organizacao: 9 },
    contextNote: "Supercopa dia 24/01, Brasileirão dia 27/01 e Libertadores no horizonte: o calendário mais cheio do estadual. Elenco e caixa sobrando, foco dividido."
  },
  {
    name: "Vasco da Gama",
    short: "VAS",
    group: "A",
    city: "Rio de Janeiro",
    stadium: "São Januário",
    pos2026: "3º lugar",
    national: "Série A · 9º em 2026 · Sul-Americana",
    nationalRating: 1630,
    big: true,
    color: "#1a1a1a",
    colorText: "#ffffff",
    context: { calendario: 6, foco: 7, organizacao: 6 },
    contextNote: "Sul-Americana só mais adiante e Brasileirão no fim de janeiro. Sem título desde 2016, o Carioca vale muito para a torcida."
  },
  {
    name: "Bangu",
    short: "BAN",
    group: "A",
    city: "Rio de Janeiro",
    stadium: "Moça Bonita",
    pos2026: "6º lugar",
    national: "Sem divisão nacional de elite",
    nationalRating: 1350,
    big: false,
    color: "#e8e3d8",
    colorText: "#b01e24",
    context: { calendario: 7, foco: 10, organizacao: 6 },
    contextNote: "Voltou da A2 e fez bonito em 2026 (venceu o Flamengo). Copa do Brasil já no início de janeiro, mas o Carioca é o ano do clube."
  },
  {
    name: "Sampaio Corrêa",
    short: "SAM",
    group: "A",
    city: "Saquarema",
    stadium: "Lourival Gomes",
    pos2026: "10º lugar",
    national: "Sem divisão nacional de elite",
    nationalRating: 1330,
    big: false,
    color: "#f2b705",
    colorText: "#123a6d",
    context: { calendario: 9, foco: 10, organizacao: 6 },
    contextNote: "Calendário limpo e foco total no estadual. Em 2026 quase caiu no Grupo X: organização precisa acompanhar a vontade."
  },
  {
    name: "Volta Redonda",
    short: "VOL",
    group: "A",
    city: "Volta Redonda",
    stadium: "Raulino de Oliveira",
    pos2026: "7º lugar",
    national: "Divisões de acesso nacionais",
    nationalRating: 1390,
    big: false,
    color: "#111111",
    colorText: "#ffd23f",
    context: { calendario: 8, foco: 9, organizacao: 7 },
    contextNote: "Clube formador organizado, entra na 2ª fase da Copa do Brasil. Costuma ser o pequeno mais chato para os grandes."
  },
  {
    name: "Nova Iguaçu",
    short: "NIG",
    group: "A",
    city: "Nova Iguaçu",
    stadium: "Jânio Moraes",
    pos2026: "11º lugar",
    national: "Divisões de acesso nacionais",
    nationalRating: 1320,
    big: false,
    color: "#f26b1d",
    colorText: "#ffffff",
    context: { calendario: 8, foco: 10, organizacao: 7 },
    contextNote: "Vice em 2024, quase rebaixado em 2026. Base forte e foco total, mas o elenco oscila muito de um ano para o outro."
  },
  {
    name: "Fluminense",
    short: "FLU",
    group: "B",
    city: "Rio de Janeiro",
    stadium: "Maracanã",
    pos2026: "Vice-campeão",
    national: "Série A · 4º em 2026 · Libertadores",
    nationalRating: 1730,
    big: true,
    color: "#7a1226",
    colorText: "#bfe3c8",
    context: { calendario: 5, foco: 6, organizacao: 7 },
    contextNote: "Libertadores e Brasileirão apertam o início do ano. Perdeu a final de 2026 nos pênaltis: motivação existe, prioridade é dividida."
  },
  {
    name: "Botafogo",
    short: "BOT",
    group: "B",
    city: "Rio de Janeiro",
    stadium: "Nilton Santos",
    pos2026: "5º lugar (campeão da Taça Rio)",
    national: "Série B 2027 · rebaixado no Brasileirão 2026",
    nationalRating: 1590,
    big: true,
    color: "#2b2b2b",
    colorText: "#ffffff",
    context: { calendario: 7, foco: 8, organizacao: 4 },
    contextNote: "Rebaixado no Brasileirão, em reconstrução e com a Série B começando mais tarde: calendário folgado e necessidade de resposta, mas organização em xeque."
  },
  {
    name: "Madureira",
    short: "MAD",
    group: "B",
    city: "Rio de Janeiro",
    stadium: "Conselheiro Galvão",
    pos2026: "4º lugar",
    national: "Sem divisão nacional de elite",
    nationalRating: 1370,
    big: false,
    color: "#1246a0",
    colorText: "#ffd23f",
    context: { calendario: 7, foco: 10, organizacao: 7 },
    contextNote: "Semifinalista em 2026, o melhor dos formadores recentes. Copa do Brasil no início de janeiro é o único desvio de foco."
  },
  {
    name: "Boavista",
    short: "BOA",
    group: "B",
    city: "Saquarema",
    stadium: "Elcyr Resende",
    pos2026: "8º lugar",
    national: "Sem divisão nacional de elite",
    nationalRating: 1350,
    big: false,
    color: "#0e7a3d",
    colorText: "#ffffff",
    context: { calendario: 7, foco: 10, organizacao: 7 },
    contextNote: "Estrutura boa em Saquarema e histórico de aprontar para cima dos grandes no início do estadual."
  },
  {
    name: "Portuguesa",
    short: "POR",
    group: "B",
    city: "Rio de Janeiro",
    stadium: "Luso-Brasileiro",
    pos2026: "9º lugar",
    national: "Sem divisão nacional de elite",
    nationalRating: 1340,
    big: false,
    color: "#0b6e4f",
    colorText: "#ffffff",
    context: { calendario: 9, foco: 10, organizacao: 6 },
    contextNote: "Calendário limpo e foco total. Em 2026 foi ao Grupo X e escapou: o risco mora na parte de baixo da tabela."
  },
  {
    name: "Americano",
    short: "AME",
    group: "B",
    city: "Campos dos Goytacazes",
    stadium: "Ferreirão",
    pos2026: "Campeão da Série A2",
    national: "Sem divisão nacional de elite",
    nationalRating: 1300,
    big: false,
    color: "#3d3d3d",
    colorText: "#f5f5f5",
    context: { calendario: 9, foco: 10, organizacao: 6 },
    contextNote: "Subiu da A2 e não enfrentou a elite nos últimos 3 anos: é o time com menos dados do modelo. Foco total, elenco a provar."
  }
];
var TEAM_BY_NAME = Object.fromEntries(TEAMS.map((t) => [t.name, t]));
var MATCHES = [
  { id: "r1j1", round: 1, home: "Vasco da Gama", away: "Madureira", window: "13/01", venue: "Arena da Amazônia, Manaus" },
  { id: "r1j2", round: 1, home: "Flamengo", away: "Boavista", window: "14/01", venue: "Mangueirão, Belém" },
  { id: "r1j3", round: 1, home: "Bangu", away: "Portuguesa", window: "13 ou 14/01", venue: "Moça Bonita" },
  { id: "r1j4", round: 1, home: "Botafogo", away: "Sampaio Corrêa", window: "13 ou 14/01", venue: "Nilton Santos" },
  { id: "r1j5", round: 1, home: "Fluminense", away: "Volta Redonda", window: "13 ou 14/01" },
  { id: "r1j6", round: 1, home: "Nova Iguaçu", away: "Americano", window: "13 ou 14/01", venue: "Jânio Moraes" },
  { id: "r2j1", round: 2, home: "Portuguesa", away: "Flamengo", window: "16 ou 17/01", venue: "Arena da Amazônia, Manaus" },
  { id: "r2j2", round: 2, home: "Boavista", away: "Vasco da Gama", window: "16 ou 17/01", venue: "Elcyr Resende, Saquarema" },
  { id: "r2j3", round: 2, home: "Botafogo", away: "Bangu", window: "16 ou 17/01", venue: "Nilton Santos" },
  { id: "r2j4", round: 2, home: "Americano", away: "Sampaio Corrêa", window: "16 ou 17/01" },
  { id: "r2j5", round: 2, home: "Madureira", away: "Volta Redonda", window: "16 ou 17/01", venue: "Conselheiro Galvão" },
  { id: "r2j6", round: 2, home: "Nova Iguaçu", away: "Fluminense", window: "16 ou 17/01" },
  { id: "r3j1", round: 3, home: "Americano", away: "Flamengo", window: "20 ou 21/01", venue: "Kleber Andrade, Cariacica" },
  { id: "r3j2", round: 3, home: "Bangu", away: "Madureira", window: "20 ou 21/01", venue: "Moça Bonita" },
  { id: "r3j3", round: 3, home: "Sampaio Corrêa", away: "Fluminense", window: "20 ou 21/01" },
  { id: "r3j4", round: 3, home: "Portuguesa", away: "Nova Iguaçu", window: "20 ou 21/01", venue: "Luso-Brasileiro" },
  { id: "r3j5", round: 3, home: "Vasco da Gama", away: "Botafogo", window: "20 ou 21/01", venue: "São Januário", note: "Primeiro clássico" },
  { id: "r3j6", round: 3, home: "Volta Redonda", away: "Boavista", window: "20 ou 21/01", venue: "Raulino de Oliveira" },
  { id: "r4j1", round: 4, home: "Fluminense", away: "Vasco da Gama", window: "23 ou 24/01", venue: "Maracanã", note: "Clássico dos Gigantes" },
  { id: "r4j2", round: 4, home: "Flamengo", away: "Madureira", window: "A remarcar", venue: "Maracanã", note: "Conflito com a Supercopa do Brasil" },
  { id: "r4j3", round: 4, home: "Sampaio Corrêa", away: "Portuguesa", window: "23 ou 24/01", venue: "Lourival Gomes, Saquarema" },
  { id: "r4j4", round: 4, home: "Volta Redonda", away: "Americano", window: "23 ou 24/01", venue: "Raulino de Oliveira" },
  { id: "r4j5", round: 4, home: "Nova Iguaçu", away: "Botafogo", window: "23 ou 24/01" },
  { id: "r4j6", round: 4, home: "Boavista", away: "Bangu", window: "23 ou 24/01", venue: "Elcyr Resende, Saquarema" },
  { id: "r5j1", round: 5, home: "Botafogo", away: "Flamengo", window: "30 ou 31/01", venue: "Nilton Santos", note: "Clássico da Rivalidade" },
  { id: "r5j2", round: 5, home: "Americano", away: "Vasco da Gama", window: "30 ou 31/01" },
  { id: "r5j3", round: 5, home: "Fluminense", away: "Bangu", window: "30 ou 31/01", venue: "Maracanã" },
  { id: "r5j4", round: 5, home: "Madureira", away: "Sampaio Corrêa", window: "30 ou 31/01", venue: "Conselheiro Galvão" },
  { id: "r5j5", round: 5, home: "Portuguesa", away: "Volta Redonda", window: "30 ou 31/01", venue: "Luso-Brasileiro" },
  { id: "r5j6", round: 5, home: "Boavista", away: "Nova Iguaçu", window: "30 ou 31/01", venue: "Elcyr Resende, Saquarema" },
  { id: "r6j1", round: 6, home: "Flamengo", away: "Fluminense", window: "6 ou 7/02", venue: "Maracanã", note: "Fla-Flu de Carnaval" },
  { id: "r6j2", round: 6, home: "Vasco da Gama", away: "Portuguesa", window: "6 ou 7/02", venue: "São Januário" },
  { id: "r6j3", round: 6, home: "Bangu", away: "Americano", window: "6 ou 7/02", venue: "Moça Bonita" },
  { id: "r6j4", round: 6, home: "Sampaio Corrêa", away: "Boavista", window: "6 ou 7/02", venue: "Lourival Gomes, Saquarema" },
  { id: "r6j5", round: 6, home: "Volta Redonda", away: "Botafogo", window: "6 ou 7/02", venue: "Raulino de Oliveira" },
  { id: "r6j6", round: 6, home: "Madureira", away: "Nova Iguaçu", window: "6 ou 7/02", venue: "Conselheiro Galvão" }
];
var ROUND_WINDOWS = {
  1: "13–14 de janeiro",
  2: "16–17 de janeiro",
  3: "20–21 de janeiro",
  4: "23–24 de janeiro",
  5: "30–31 de janeiro",
  6: "6–7 de fevereiro · Carnaval"
};
// client/src/history.ts
var CAMPAIGN = {
  Flamengo: {
    ppg: 2.068,
    gf: 2.18,
    ga: 0.61,
    byYear: {
      "2024": [
        36,
        14
      ],
      "2025": [
        33,
        15
      ],
      "2026": [
        17,
        10
      ]
    }
  },
  Fluminense: {
    ppg: 1.849,
    gf: 1.3,
    ga: 0.77,
    byYear: {
      "2024": [
        22,
        13
      ],
      "2025": [
        22,
        15
      ],
      "2026": [
        23,
        10
      ]
    }
  },
  "Vasco da Gama": {
    ppg: 1.462,
    gf: 1.26,
    ga: 0.83,
    byYear: {
      "2024": [
        22,
        12
      ],
      "2025": [
        17,
        13
      ],
      "2026": [
        13,
        9
      ]
    }
  },
  Botafogo: {
    ppg: 1.516,
    gf: 1.22,
    ga: 0.91,
    byYear: {
      "2024": [
        32,
        15
      ],
      "2025": [
        13,
        11
      ],
      "2026": [
        13,
        9
      ]
    }
  },
  Bangu: {
    ppg: 0.967,
    gf: 0.83,
    ga: 1.62,
    byYear: {
      "2024": [
        8,
        11
      ],
      "2025": [
        4,
        11
      ],
      "2026": [
        14,
        9
      ]
    }
  },
  Boavista: {
    ppg: 1.162,
    gf: 0.93,
    ga: 1.29,
    byYear: {
      "2024": [
        22,
        15
      ],
      "2025": [
        15,
        13
      ],
      "2026": [
        9,
        9
      ]
    }
  },
  Madureira: {
    ppg: 1.191,
    gf: 0.91,
    ga: 1.43,
    byYear: {
      "2024": [
        10,
        11
      ],
      "2025": [
        19,
        15
      ],
      "2026": [
        11,
        9
      ]
    }
  },
  "Nova Iguaçu": {
    ppg: 1.273,
    gf: 1.08,
    ga: 1.1,
    byYear: {
      "2024": [
        28,
        15
      ],
      "2025": [
        17,
        13
      ],
      "2026": [
        12,
        12
      ]
    }
  },
  Portuguesa: {
    ppg: 1.254,
    gf: 1.32,
    ga: 1.51,
    byYear: {
      "2024": [
        15,
        13
      ],
      "2025": [
        10,
        11
      ],
      "2026": [
        18,
        12
      ]
    }
  },
  "Sampaio Corrêa": {
    ppg: 1.43,
    gf: 1.41,
    ga: 1.46,
    byYear: {
      "2024": [
        10,
        13
      ],
      "2025": [
        26,
        15
      ],
      "2026": [
        17,
        12
      ]
    }
  },
  "Volta Redonda": {
    ppg: 1.406,
    gf: 1.12,
    ga: 1.19,
    byYear: {
      "2024": [
        9,
        11
      ],
      "2025": [
        21,
        13
      ],
      "2026": [
        13,
        9
      ]
    }
  },
  Americano: {
    ppg: null,
    gf: null,
    ga: null,
    byYear: {}
  }
};
var PAIRS = {
  "Bangu|Portuguesa": {
    games: 2,
    wGames: 3,
    pts: {
      Portuguesa: 9,
      Bangu: 0
    },
    raw: [
      "2024: Portuguesa 1x0 Bangu",
      "2025: Bangu 0x1 Portuguesa"
    ]
  },
  "Botafogo|Madureira": {
    games: 2,
    wGames: 3,
    pts: {
      Botafogo: 3,
      Madureira: 6
    },
    raw: [
      "2024: Botafogo 1x0 Madureira",
      "2025: Botafogo 0x2 Madureira"
    ]
  },
  "Nova Iguaçu|Sampaio Corrêa": {
    games: 5,
    wGames: 12,
    pts: {
      "Nova Iguaçu": 30,
      "Sampaio Corrêa": 3
    },
    raw: [
      "2024: Nova Iguaçu 2x1 Sampaio Corrêa",
      "2025: Nova Iguaçu 1x0 Sampaio Corrêa",
      "2026: Sampaio Corrêa 1x3 Nova Iguaçu",
      "2026: Sampaio Corrêa 1x1 Nova Iguaçu",
      "2026: Nova Iguaçu 2x0 Sampaio Corrêa"
    ]
  },
  "Boavista|Vasco da Gama": {
    games: 3,
    wGames: 6,
    pts: {
      "Vasco da Gama": 14,
      Boavista: 2
    },
    raw: [
      "2024: Vasco da Gama 2x0 Boavista",
      "2025: Boavista 1x1 Vasco da Gama",
      "2026: Boavista 0x3 Vasco da Gama"
    ]
  },
  "Fluminense|Volta Redonda": {
    games: 4,
    wGames: 7,
    pts: {
      "Volta Redonda": 9,
      Fluminense: 9
    },
    raw: [
      "2024: Volta Redonda 1x1 Fluminense",
      "2025: Volta Redonda 1x0 Fluminense",
      "2025: Fluminense 4x0 Volta Redonda",
      "2025: Volta Redonda 0x0 Fluminense"
    ]
  },
  "Bangu|Botafogo": {
    games: 3,
    wGames: 6,
    pts: {
      Botafogo: 18,
      Bangu: 0
    },
    raw: [
      "2024: Botafogo 2x0 Bangu",
      "2025: Botafogo 2x0 Bangu",
      "2026: Botafogo 2x0 Bangu"
    ]
  },
  "Fluminense|Portuguesa": {
    games: 2,
    wGames: 3,
    pts: {
      Fluminense: 9,
      Portuguesa: 0
    },
    raw: [
      "2024: Fluminense 2x1 Portuguesa",
      "2025: Portuguesa 1x3 Fluminense"
    ]
  },
  "Boavista|Volta Redonda": {
    games: 3,
    wGames: 6,
    pts: {
      "Volta Redonda": 9,
      Boavista: 9
    },
    raw: [
      "2024: Volta Redonda 2x3 Boavista",
      "2025: Boavista 2x0 Volta Redonda",
      "2026: Volta Redonda 1x0 Boavista"
    ]
  },
  "Flamengo|Nova Iguaçu": {
    games: 4,
    wGames: 5,
    pts: {
      "Nova Iguaçu": 7,
      Flamengo: 7
    },
    raw: [
      "2024: Nova Iguaçu 1x1 Flamengo",
      "2024: Nova Iguaçu 0x3 Flamengo",
      "2024: Flamengo 1x0 Nova Iguaçu",
      "2025: Flamengo 1x2 Nova Iguaçu"
    ]
  },
  "Sampaio Corrêa|Vasco da Gama": {
    games: 2,
    wGames: 3,
    pts: {
      "Sampaio Corrêa": 3,
      "Vasco da Gama": 3
    },
    raw: [
      "2024: Sampaio Corrêa 3x3 Vasco da Gama",
      "2025: Sampaio Corrêa 0x0 Vasco da Gama"
    ]
  },
  "Bangu|Nova Iguaçu": {
    games: 3,
    wGames: 6,
    pts: {
      Bangu: 11,
      "Nova Iguaçu": 5
    },
    raw: [
      "2024: Bangu 2x3 Nova Iguaçu",
      "2025: Nova Iguaçu 1x1 Bangu",
      "2026: Nova Iguaçu 1x2 Bangu"
    ]
  },
  "Portuguesa|Sampaio Corrêa": {
    games: 4,
    wGames: 9,
    pts: {
      Portuguesa: 12,
      "Sampaio Corrêa": 15
    },
    raw: [
      "2024: Portuguesa 1x0 Sampaio Corrêa",
      "2025: Sampaio Corrêa 3x1 Portuguesa",
      "2026: Sampaio Corrêa 3x2 Portuguesa",
      "2026: Portuguesa 2x0 Sampaio Corrêa"
    ]
  },
  "Boavista|Botafogo": {
    games: 6,
    wGames: 11,
    pts: {
      Boavista: 8,
      Botafogo: 20
    },
    raw: [
      "2024: Boavista 1x0 Botafogo",
      "2024: Boavista 0x4 Botafogo",
      "2024: Botafogo 2x0 Boavista",
      "2025: Boavista 1x1 Botafogo",
      "2026: Boavista 0x2 Botafogo",
      "2026: Botafogo 0x0 Boavista"
    ]
  },
  "Madureira|Vasco da Gama": {
    games: 3,
    wGames: 6,
    pts: {
      "Vasco da Gama": 12,
      Madureira: 3
    },
    raw: [
      "2024: Vasco da Gama 2x0 Madureira",
      "2025: Vasco da Gama 2x0 Madureira",
      "2026: Madureira 0x0 Vasco da Gama"
    ]
  },
  "Flamengo|Volta Redonda": {
    games: 3,
    wGames: 6,
    pts: {
      Flamengo: 9,
      "Volta Redonda": 9
    },
    raw: [
      "2024: Flamengo 3x0 Volta Redonda",
      "2025: Volta Redonda 0x2 Flamengo",
      "2026: Volta Redonda 3x0 Flamengo"
    ]
  },
  "Botafogo|Sampaio Corrêa": {
    games: 5,
    wGames: 8,
    pts: {
      Botafogo: 9,
      "Sampaio Corrêa": 15
    },
    raw: [
      "2024: Botafogo 2x0 Sampaio Corrêa",
      "2024: Sampaio Corrêa 1x2 Botafogo",
      "2024: Botafogo 2x1 Sampaio Corrêa",
      "2025: Sampaio Corrêa 2x1 Botafogo",
      "2026: Sampaio Corrêa 2x1 Botafogo"
    ]
  },
  "Flamengo|Portuguesa": {
    games: 3,
    wGames: 6,
    pts: {
      Portuguesa: 4,
      Flamengo: 10
    },
    raw: [
      "2024: Portuguesa 0x0 Flamengo",
      "2025: Portuguesa 0x5 Flamengo",
      "2026: Flamengo 1x1 Portuguesa"
    ]
  },
  "Madureira|Volta Redonda": {
    games: 3,
    wGames: 6,
    pts: {
      Madureira: 12,
      "Volta Redonda": 3
    },
    raw: [
      "2024: Madureira 3x1 Volta Redonda",
      "2025: Madureira 2x0 Volta Redonda",
      "2026: Volta Redonda 1x1 Madureira"
    ]
  },
  "Bangu|Vasco da Gama": {
    games: 2,
    wGames: 3,
    pts: {
      Bangu: 3,
      "Vasco da Gama": 3
    },
    raw: [
      "2024: Bangu 2x2 Vasco da Gama",
      "2025: Vasco da Gama 0x0 Bangu"
    ]
  },
  "Fluminense|Nova Iguaçu": {
    games: 3,
    wGames: 6,
    pts: {
      Fluminense: 18,
      "Nova Iguaçu": 0
    },
    raw: [
      "2024: Fluminense 3x0 Nova Iguaçu",
      "2025: Fluminense 2x0 Nova Iguaçu",
      "2026: Nova Iguaçu 2x3 Fluminense"
    ]
  },
  "Botafogo|Portuguesa": {
    games: 3,
    wGames: 6,
    pts: {
      Botafogo: 16,
      Portuguesa: 1
    },
    raw: [
      "2024: Botafogo 1x1 Portuguesa",
      "2025: Botafogo 2x0 Portuguesa",
      "2026: Portuguesa 0x2 Botafogo"
    ]
  },
  "Nova Iguaçu|Vasco da Gama": {
    games: 5,
    wGames: 8,
    pts: {
      "Nova Iguaçu": 12,
      "Vasco da Gama": 6
    },
    raw: [
      "2024: Nova Iguaçu 2x0 Vasco da Gama",
      "2024: Vasco da Gama 1x1 Nova Iguaçu",
      "2024: Nova Iguaçu 1x0 Vasco da Gama",
      "2025: Nova Iguaçu 1x1 Vasco da Gama",
      "2026: Vasco da Gama 0x0 Nova Iguaçu"
    ]
  },
  "Flamengo|Sampaio Corrêa": {
    games: 3,
    wGames: 6,
    pts: {
      "Sampaio Corrêa": 0,
      Flamengo: 18
    },
    raw: [
      "2024: Sampaio Corrêa 0x2 Flamengo",
      "2025: Flamengo 2x0 Sampaio Corrêa",
      "2026: Flamengo 7x1 Sampaio Corrêa"
    ]
  },
  "Boavista|Madureira": {
    games: 3,
    wGames: 6,
    pts: {
      Madureira: 14,
      Boavista: 2
    },
    raw: [
      "2024: Madureira 3x0 Boavista",
      "2025: Boavista 0x0 Madureira",
      "2026: Madureira 2x1 Boavista"
    ]
  },
  "Bangu|Fluminense": {
    games: 3,
    wGames: 6,
    pts: {
      Fluminense: 18,
      Bangu: 0
    },
    raw: [
      "2024: Fluminense 4x1 Bangu",
      "2025: Fluminense 3x2 Bangu",
      "2026: Fluminense 3x1 Bangu"
    ]
  },
  "Botafogo|Nova Iguaçu": {
    games: 2,
    wGames: 3,
    pts: {
      Botafogo: 7,
      "Nova Iguaçu": 1
    },
    raw: [
      "2024: Botafogo 2x2 Nova Iguaçu",
      "2025: Nova Iguaçu 0x1 Botafogo"
    ]
  },
  "Sampaio Corrêa|Volta Redonda": {
    games: 2,
    wGames: 3,
    pts: {
      "Sampaio Corrêa": 0,
      "Volta Redonda": 9
    },
    raw: [
      "2024: Sampaio Corrêa 0x2 Volta Redonda",
      "2025: Sampaio Corrêa 1x3 Volta Redonda"
    ]
  },
  "Boavista|Fluminense": {
    games: 3,
    wGames: 6,
    pts: {
      Boavista: 12,
      Fluminense: 3
    },
    raw: [
      "2024: Boavista 2x2 Fluminense",
      "2025: Fluminense 1x1 Boavista",
      "2026: Boavista 1x0 Fluminense"
    ]
  },
  "Madureira|Portuguesa": {
    games: 3,
    wGames: 6,
    pts: {
      Madureira: 1,
      Portuguesa: 16
    },
    raw: [
      "2024: Madureira 0x0 Portuguesa",
      "2025: Portuguesa 2x1 Madureira",
      "2026: Madureira 0x2 Portuguesa"
    ]
  },
  "Bangu|Volta Redonda": {
    games: 4,
    wGames: 9,
    pts: {
      Bangu: 13,
      "Volta Redonda": 10
    },
    raw: [
      "2024: Bangu 1x1 Volta Redonda",
      "2025: Bangu 0x1 Volta Redonda",
      "2026: Bangu 1x0 Volta Redonda",
      "2026: Volta Redonda 1x1 Bangu"
    ]
  },
  "Botafogo|Flamengo": {
    games: 3,
    wGames: 6,
    pts: {
      Flamengo: 18,
      Botafogo: 0
    },
    raw: [
      "2024: Flamengo 1x0 Botafogo",
      "2025: Flamengo 1x0 Botafogo",
      "2026: Botafogo 1x2 Flamengo"
    ]
  },
  "Madureira|Nova Iguaçu": {
    games: 4,
    wGames: 7,
    pts: {
      "Nova Iguaçu": 11,
      Madureira: 8
    },
    raw: [
      "2024: Nova Iguaçu 1x0 Madureira",
      "2025: Nova Iguaçu 2x1 Madureira",
      "2025: Madureira 0x0 Nova Iguaçu",
      "2025: Nova Iguaçu 1x2 Madureira"
    ]
  },
  "Fluminense|Sampaio Corrêa": {
    games: 2,
    wGames: 3,
    pts: {
      Fluminense: 5,
      "Sampaio Corrêa": 2
    },
    raw: [
      "2024: Fluminense 1x0 Sampaio Corrêa",
      "2025: Fluminense 0x0 Sampaio Corrêa"
    ]
  },
  "Boavista|Portuguesa": {
    games: 5,
    wGames: 8,
    pts: {
      Boavista: 16,
      Portuguesa: 4
    },
    raw: [
      "2024: Boavista 2x2 Portuguesa",
      "2024: Portuguesa 1x1 Boavista",
      "2024: Boavista 3x2 Portuguesa",
      "2025: Boavista 2x2 Portuguesa",
      "2026: Boavista 3x2 Portuguesa"
    ]
  },
  "Madureira|Sampaio Corrêa": {
    games: 5,
    wGames: 10,
    pts: {
      "Sampaio Corrêa": 21,
      Madureira: 9
    },
    raw: [
      "2024: Sampaio Corrêa 2x1 Madureira",
      "2025: Madureira 0x1 Sampaio Corrêa",
      "2025: Madureira 1x2 Sampaio Corrêa",
      "2025: Sampaio Corrêa 4x2 Madureira",
      "2026: Madureira 2x1 Sampaio Corrêa"
    ]
  },
  "Botafogo|Volta Redonda": {
    games: 3,
    wGames: 6,
    pts: {
      "Volta Redonda": 6,
      Botafogo: 12
    },
    raw: [
      "2024: Volta Redonda 0x3 Botafogo",
      "2025: Botafogo 1x2 Volta Redonda",
      "2026: Botafogo 1x0 Volta Redonda"
    ]
  },
  "Fluminense|Vasco da Gama": {
    games: 4,
    wGames: 9,
    pts: {
      Fluminense: 19,
      "Vasco da Gama": 4
    },
    raw: [
      "2024: Fluminense 0x0 Vasco da Gama",
      "2025: Vasco da Gama 1x2 Fluminense",
      "2026: Vasco da Gama 0x1 Fluminense",
      "2026: Fluminense 1x1 Vasco da Gama"
    ]
  },
  "Boavista|Nova Iguaçu": {
    games: 2,
    wGames: 3,
    pts: {
      "Nova Iguaçu": 3,
      Boavista: 3
    },
    raw: [
      "2024: Nova Iguaçu 1x1 Boavista",
      "2025: Nova Iguaçu 0x0 Boavista"
    ]
  },
  "Bangu|Flamengo": {
    games: 3,
    wGames: 6,
    pts: {
      Bangu: 9,
      Flamengo: 9
    },
    raw: [
      "2024: Bangu 0x3 Flamengo",
      "2025: Bangu 0x5 Flamengo",
      "2026: Bangu 2x1 Flamengo"
    ]
  },
  "Fluminense|Madureira": {
    games: 3,
    wGames: 6,
    pts: {
      Madureira: 2,
      Fluminense: 14
    },
    raw: [
      "2024: Madureira 0x1 Fluminense",
      "2025: Madureira 0x0 Fluminense",
      "2026: Fluminense 2x1 Madureira"
    ]
  },
  "Botafogo|Vasco da Gama": {
    games: 3,
    wGames: 6,
    pts: {
      Botafogo: 0,
      "Vasco da Gama": 18
    },
    raw: [
      "2024: Botafogo 2x4 Vasco da Gama",
      "2025: Vasco da Gama 1x0 Botafogo",
      "2026: Vasco da Gama 2x0 Botafogo"
    ]
  },
  "Portuguesa|Volta Redonda": {
    games: 2,
    wGames: 3,
    pts: {
      "Volta Redonda": 7,
      Portuguesa: 1
    },
    raw: [
      "2024: Volta Redonda 2x2 Portuguesa",
      "2025: Volta Redonda 2x1 Portuguesa"
    ]
  },
  "Bangu|Sampaio Corrêa": {
    games: 2,
    wGames: 3,
    pts: {
      "Sampaio Corrêa": 9,
      Bangu: 0
    },
    raw: [
      "2024: Sampaio Corrêa 2x0 Bangu",
      "2025: Sampaio Corrêa 3x0 Bangu"
    ]
  },
  "Boavista|Flamengo": {
    games: 2,
    wGames: 3,
    pts: {
      Flamengo: 3,
      Boavista: 6
    },
    raw: [
      "2024: Flamengo 4x0 Boavista",
      "2025: Flamengo 1x2 Boavista"
    ]
  },
  "Vasco da Gama|Volta Redonda": {
    games: 3,
    wGames: 6,
    pts: {
      "Vasco da Gama": 8,
      "Volta Redonda": 5
    },
    raw: [
      "2024: Vasco da Gama 2x1 Volta Redonda",
      "2025: Vasco da Gama 2x2 Volta Redonda",
      "2026: Vasco da Gama 1x1 Volta Redonda"
    ]
  },
  "Nova Iguaçu|Portuguesa": {
    games: 5,
    wGames: 12,
    pts: {
      Portuguesa: 15,
      "Nova Iguaçu": 15
    },
    raw: [
      "2024: Portuguesa 1x2 Nova Iguaçu",
      "2025: Portuguesa 0x1 Nova Iguaçu",
      "2026: Portuguesa 1x0 Nova Iguaçu",
      "2026: Portuguesa 1x1 Nova Iguaçu",
      "2026: Nova Iguaçu 1x1 Portuguesa"
    ]
  },
  "Flamengo|Fluminense": {
    games: 8,
    wGames: 15,
    pts: {
      Flamengo: 20,
      Fluminense: 17
    },
    raw: [
      "2024: Flamengo 2x0 Fluminense",
      "2024: Fluminense 0x2 Flamengo",
      "2024: Flamengo 0x0 Fluminense",
      "2025: Fluminense 0x0 Flamengo",
      "2025: Fluminense 1x2 Flamengo",
      "2025: Flamengo 0x0 Fluminense",
      "2026: Fluminense 2x1 Flamengo",
      "2026: Fluminense 0x0 Flamengo"
    ]
  },
  "Bangu|Madureira": {
    games: 3,
    wGames: 6,
    pts: {
      Bangu: 3,
      Madureira: 15
    },
    raw: [
      "2024: Bangu 2x1 Madureira",
      "2025: Bangu 0x3 Madureira",
      "2026: Bangu 0x1 Madureira"
    ]
  },
  "Boavista|Sampaio Corrêa": {
    games: 5,
    wGames: 10,
    pts: {
      Boavista: 10,
      "Sampaio Corrêa": 13
    },
    raw: [
      "2024: Boavista 3x2 Sampaio Corrêa",
      "2025: Boavista 1x1 Sampaio Corrêa",
      "2025: Boavista 0x0 Sampaio Corrêa",
      "2025: Sampaio Corrêa 3x0 Boavista",
      "2026: Sampaio Corrêa 1x1 Boavista"
    ]
  },
  "Flamengo|Madureira": {
    games: 4,
    wGames: 9,
    pts: {
      Flamengo: 23,
      Madureira: 2
    },
    raw: [
      "2024: Flamengo 3x0 Madureira",
      "2025: Madureira 1x1 Flamengo",
      "2026: Flamengo 3x0 Madureira",
      "2026: Madureira 0x8 Flamengo"
    ]
  },
  "Botafogo|Fluminense": {
    games: 3,
    wGames: 6,
    pts: {
      Fluminense: 9,
      Botafogo: 9
    },
    raw: [
      "2024: Fluminense 2x4 Botafogo",
      "2025: Botafogo 2x1 Fluminense",
      "2026: Botafogo 0x1 Fluminense"
    ]
  },
  "Portuguesa|Vasco da Gama": {
    games: 2,
    wGames: 3,
    pts: {
      "Vasco da Gama": 9,
      Portuguesa: 0
    },
    raw: [
      "2024: Vasco da Gama 4x0 Portuguesa",
      "2025: Vasco da Gama 4x1 Portuguesa"
    ]
  },
  "Nova Iguaçu|Volta Redonda": {
    games: 3,
    wGames: 6,
    pts: {
      "Volta Redonda": 5,
      "Nova Iguaçu": 8
    },
    raw: [
      "2024: Volta Redonda 1x2 Nova Iguaçu",
      "2025: Volta Redonda 0x0 Nova Iguaçu",
      "2026: Nova Iguaçu 2x2 Volta Redonda"
    ]
  },
  "Bangu|Boavista": {
    games: 3,
    wGames: 6,
    pts: {
      Boavista: 8,
      Bangu: 5
    },
    raw: [
      "2024: Boavista 5x3 Bangu",
      "2025: Bangu 0x0 Boavista",
      "2026: Bangu 1x1 Boavista"
    ]
  },
  "Flamengo|Vasco da Gama": {
    games: 4,
    wGames: 9,
    pts: {
      Flamengo: 27,
      "Vasco da Gama": 0
    },
    raw: [
      "2025: Flamengo 2x0 Vasco da Gama",
      "2025: Vasco da Gama 0x1 Flamengo",
      "2025: Flamengo 2x1 Vasco da Gama",
      "2026: Flamengo 1x0 Vasco da Gama"
    ]
  }
};

// client/src/model.ts
function defaultContext() {
  return Object.fromEntries(TEAMS.map((t) => [t.name, { ...t.context }]));
}
var AGENTS = [
  {
    id: "confronto",
    name: "Agente Confronto Direto",
    criteria: "Só olha os duelos dos últimos 3 anos de Carioca (2026 vale 3, 2025 vale 2, 2024 vale 1): quem costuma ganhar de quem, com ajuste par a par em cada jogo.",
    homeAdv: 45,
    h2hFactor: 1.8,
    earlyFactor: 0.5
  },
  {
    id: "forma",
    name: "Agente Forma Recente",
    criteria: "Campanha no Carioca 2024–2026: pontos por jogo ponderados pelo ano. Quem vem jogando bem o estadual, continua jogando bem.",
    homeAdv: 55,
    h2hFactor: 0.4,
    earlyFactor: 0.5
  },
  {
    id: "mando",
    name: "Agente Mando & Tabela",
    criteria: "Mistura forma e divisão nacional, mas pesa o mando de campo quase o dobro: Moça Bonita, Conselheiro Galvão e Raulino não são o Maracanã.",
    homeAdv: 100,
    h2hFactor: 0.4,
    earlyFactor: 0.5
  },
  {
    id: "elenco",
    name: "Agente Elenco & Divisão",
    criteria: "Força bruta do elenco pela divisão nacional de 2027: Série A e Libertadores no topo, Série B do Botafogo no meio, formadores embaixo.",
    homeAdv: 55,
    h2hFactor: 0.25,
    earlyFactor: 0.5
  },
  {
    id: "contexto",
    name: "Agente Contexto",
    criteria: "O critério do Fabio: calendário simultâneo, importância que o clube dá ao Carioca e saúde financeira/organização. Nas 2 primeiras rodadas, grande com foco dividido joga desfalcado — a FERJ só obriga titulares da 3ª rodada em diante.",
    homeAdv: 55,
    h2hFactor: 0.4,
    earlyFactor: 1.8
  }
];
var CONSENSUS = {
  id: "consenso",
  name: "Média dos 5 agentes",
  criteria: "",
  homeAdv: 60,
  h2hFactor: 0.8,
  earlyFactor: 1
};
function formRating(team) {
  const ppg = CAMPAIGN[team]?.ppg ?? 0.95;
  return 1500 + (ppg - 1.35) * 270;
}
function h2hRating(team) {
  let pts = 0;
  let max = 0;
  for (const [key, pair] of Object.entries(PAIRS)) {
    if (!key.split("|").includes(team))
      continue;
    pts += pair.pts[team] ?? 0;
    max += 3 * pair.wGames;
  }
  if (max === 0)
    return 1390;
  const share = pts / max;
  return 1500 + (share - 0.42) * 620;
}
function contextScore(ctx) {
  return (ctx.calendario + ctx.foco + ctx.organizacao) / 3;
}
function agentRatings(context) {
  const out = {};
  for (const agent of AGENTS)
    out[agent.id] = {};
  out[CONSENSUS.id] = {};
  for (const team of TEAMS) {
    const form = formRating(team.name);
    const national = team.nationalRating;
    const ctx = context[team.name] ?? team.context;
    const ratings = {
      confronto: h2hRating(team.name),
      forma: form,
      mando: form * 0.55 + national * 0.45,
      elenco: national,
      contexto: form * 0.5 + national * 0.18 + (contextScore(ctx) - 5.5) * 42 + 160
    };
    let sum = 0;
    for (const agent of AGENTS) {
      const r = ratings[agent.id] ?? 1500;
      const bucket = out[agent.id];
      if (bucket)
        bucket[team.name] = r;
      sum += r;
    }
    const consensus = out[CONSENSUS.id];
    if (consensus)
      consensus[team.name] = sum / AGENTS.length;
  }
  return out;
}
function h2hAdjustment(home, away) {
  const key = [home, away].sort().join("|");
  const pair = PAIRS[key];
  if (!pair || pair.wGames === 0)
    return 0;
  const shareHome = (pair.pts[home] ?? 0) / (3 * pair.wGames);
  const shareAway = (pair.pts[away] ?? 0) / (3 * pair.wGames);
  const confidence = Math.min(1, pair.wGames / 10);
  const adj = (shareHome - shareAway) * 110 * confidence;
  return Math.max(-75, Math.min(75, adj));
}
function matchProbs(home, away, round, ratings, agent, context) {
  let diff = (ratings[home] ?? 1500) - (ratings[away] ?? 1500) + agent.homeAdv;
  diff += h2hAdjustment(home, away) * agent.h2hFactor;
  if (round <= 2) {
    for (const [team, sign] of [[home, 1], [away, -1]]) {
      const meta = TEAM_BY_NAME[team];
      if (meta?.big) {
        const foco = (context[team] ?? meta.context).foco;
        diff += sign * -(10 - foco) * 7 * agent.earlyFactor;
      }
    }
  }
  const pHomeNoDraw = 1 / (1 + Math.pow(10, -diff / 400));
  const draw = Math.max(0.16, Math.min(0.3, 0.3 - Math.abs(diff) * 0.00045));
  return {
    home: (1 - draw) * pHomeNoDraw,
    draw,
    away: (1 - draw) * (1 - pHomeNoDraw)
  };
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function poisson(rand, lambda) {
  const limit = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= rand();
  } while (p > limit && k < 9);
  return k - 1;
}
function emptyStanding(team) {
  return { team, pts: 0, wins: 0, gf: 0, ga: 0 };
}
function applyScore(table, home, away, hg, ag) {
  const h = table.get(home);
  const a = table.get(away);
  if (!h || !a)
    return;
  h.gf += hg;
  h.ga += ag;
  a.gf += ag;
  a.ga += hg;
  if (hg > ag) {
    h.pts += 3;
    h.wins++;
  } else if (ag > hg) {
    a.pts += 3;
    a.wins++;
  } else {
    h.pts++;
    a.pts++;
  }
}
function sortStandings(rows, rand) {
  return [...rows].sort((x, y) => y.pts - x.pts || y.wins - x.wins || y.gf - y.ga - (x.gf - x.ga) || y.gf - x.gf || rand() - 0.5);
}
function simulate(agent, ratings, context, results, runs, seed) {
  const rand = mulberry32(seed);
  const probs = {};
  for (const m of MATCHES) {
    probs[m.id] = matchProbs(m.home, m.away, m.round, ratings, agent, context);
  }
  const tally = new Map;
  for (const t of TEAMS) {
    tally.set(t.name, {
      team: t.name,
      champion: 0,
      final: 0,
      semifinal: 0,
      quarterfinal: 0,
      guanabara: 0,
      grupoX: 0,
      relegated: 0,
      repescagem: 0,
      expPoints: 0,
      ptsSum: 0
    });
  }
  const bump = (team, key) => {
    const row = tally.get(team);
    if (row)
      row[key]++;
  };
  const probCache = new Map;
  const cachedProbs = (home, away, round) => {
    const key = `${home}|${away}|${round <= 2 ? "early" : "late"}`;
    let p = probCache.get(key);
    if (!p) {
      p = matchProbs(home, away, round, ratings, agent, context);
      probCache.set(key, p);
    }
    return p;
  };
  const playMatch = (home, away, round) => {
    const p = cachedProbs(home, away, round);
    const roll = rand();
    if (roll < p.draw) {
      const g = poisson(rand, 1.05);
      return [g, g];
    }
    const homeWins = roll < p.draw + p.home;
    const margin = 1 + poisson(rand, 0.75);
    const loserGoals = poisson(rand, 0.85);
    return homeWins ? [loserGoals + margin, loserGoals] : [loserGoals, loserGoals + margin];
  };
  const knockoutSingle = (home, away, drawAdvantage) => {
    const p = cachedProbs(home, away, 9);
    const roll = rand();
    if (roll < p.home)
      return home;
    if (roll < p.home + p.away)
      return away;
    if (drawAdvantage === "home")
      return home;
    const diff = (ratings[home] ?? 1500) - (ratings[away] ?? 1500);
    return rand() < 0.5 + diff / 4000 ? home : away;
  };
  const knockoutTwoLegs = (a, b) => {
    const [ag1, bg1] = playMatch(a, b, 9);
    const [bg2, ag2] = playMatch(b, a, 9);
    const aggA = ag1 + ag2;
    const aggB = bg1 + bg2;
    if (aggA !== aggB)
      return aggA > aggB ? a : b;
    const diff = (ratings[a] ?? 1500) - (ratings[b] ?? 1500);
    return rand() < 0.5 + diff / 4000 ? a : b;
  };
  for (let run = 0;run < runs; run++) {
    const table = new Map(TEAMS.map((t) => [t.name, emptyStanding(t.name)]));
    for (const m of MATCHES) {
      const fixed = results[m.id];
      const [hg, ag] = fixed ? [fixed.homeGoals, fixed.awayGoals] : playMatch(m.home, m.away, m.round);
      applyScore(table, m.home, m.away, hg, ag);
    }
    const groupA = sortStandings(TEAMS.filter((t) => t.group === "A").map((t) => table.get(t.name) ?? emptyStanding(t.name)), rand);
    const groupB = sortStandings(TEAMS.filter((t) => t.group === "B").map((t) => table.get(t.name) ?? emptyStanding(t.name)), rand);
    for (const row of [...groupA, ...groupB]) {
      const t = tally.get(row.team);
      if (t)
        t.ptsSum += row.pts;
    }
    const leaderA = groupA[0];
    const leaderB = groupB[0];
    if (leaderA && leaderB) {
      bump(leaderA.pts >= leaderB.pts ? leaderA.team : leaderB.team, "guanabara");
    }
    const quarters = [];
    for (const group of [groupA, groupB]) {
      const [g1, g2, g3, g4] = group;
      if (g1 && g2 && g3 && g4) {
        quarters.push([g1, g4], [g2, g3]);
        for (const s of [g1, g2, g3, g4])
          bump(s.team, "quarterfinal");
      }
      const g5 = group[4];
      const g6 = group[5];
      if (g5)
        bump(g5.team, "grupoX");
      if (g6)
        bump(g6.team, "grupoX");
    }
    const semifinalists = quarters.map(([home, away]) => knockoutSingle(home.team, away.team, "home"));
    for (const s of semifinalists)
      bump(s, "semifinal");
    const shuffled = [...semifinalists].sort(() => rand() - 0.5);
    const [s1, s2, s3, s4] = shuffled;
    if (s1 && s2 && s3 && s4) {
      const finalist1 = knockoutTwoLegs(s1, s2);
      const finalist2 = knockoutTwoLegs(s3, s4);
      bump(finalist1, "final");
      bump(finalist2, "final");
      bump(knockoutSingle(finalist1, finalist2, "pens"), "champion");
    }
    const grupoXTeams = [groupA[4], groupA[5], groupB[4], groupB[5]].filter((s) => Boolean(s)).map((s) => s.team);
    const xTable = new Map(grupoXTeams.map((t) => [t, emptyStanding(t)]));
    for (const home of grupoXTeams) {
      for (const away of grupoXTeams) {
        if (home === away)
          continue;
        const [hg, ag] = playMatch(home, away, 9);
        applyScore(xTable, home, away, hg, ag);
      }
    }
    const xSorted = sortStandings([...xTable.values()], rand);
    const last = xSorted[xSorted.length - 1];
    const secondLast = xSorted[xSorted.length - 2];
    if (last)
      bump(last.team, "relegated");
    if (secondLast)
      bump(secondLast.team, "repescagem");
  }
  const teams = [...tally.values()].map(({ ptsSum, ...row }) => ({
    ...row,
    champion: row.champion / runs,
    final: row.final / runs,
    semifinal: row.semifinal / runs,
    quarterfinal: row.quarterfinal / runs,
    guanabara: row.guanabara / runs,
    grupoX: row.grupoX / runs,
    relegated: row.relegated / runs,
    repescagem: row.repescagem / runs,
    expPoints: ptsSum / runs
  }));
  return { teams, matchProbs: probs, ratings };
}
function projectAll(context, results) {
  const ratingsByAgent = agentRatings(context);
  const consensus = simulate(CONSENSUS, ratingsByAgent[CONSENSUS.id] ?? {}, context, results, 12000, 20270113);
  const byAgent = {};
  AGENTS.forEach((agent, i) => {
    byAgent[agent.id] = simulate(agent, ratingsByAgent[agent.id] ?? {}, context, results, 3000, 77000 + i * 131);
  });
  return { consensus, byAgent, ratingsByAgent };
}
function preTournamentProbs(context) {
  const ratings = agentRatings(context)[CONSENSUS.id] ?? {};
  const out = {};
  for (const m of MATCHES)
    out[m.id] = matchProbs(m.home, m.away, m.round, ratings, CONSENSUS, context);
  return out;
}
function outcomeOf(homeGoals, awayGoals) {
  return homeGoals > awayGoals ? "H" : homeGoals < awayGoals ? "A" : "D";
}
function pickPoints(prob) {
  return Math.round(6 + 14 * (1 - prob));
}
function scoreProjection(projection, results, outcomes, probs) {
  let matchPoints = 0;
  let hits = 0;
  let played = 0;
  for (const m of MATCHES) {
    const result = results[m.id];
    if (!result)
      continue;
    played++;
    const pick = projection.picks[m.id];
    if (pick && pick === outcomeOf(result.homeGoals, result.awayGoals)) {
      hits++;
      const p = probs[m.id];
      const prob = p ? pick === "H" ? p.home : pick === "D" ? p.draw : p.away : 0.33;
      matchPoints += pickPoints(prob);
    }
  }
  let bonusPoints = 0;
  if (outcomes.champion && projection.champion === outcomes.champion)
    bonusPoints += 60;
  if (outcomes.relegated && projection.relegated === outcomes.relegated)
    bonusPoints += 40;
  for (const team of projection.semifinalists) {
    if (outcomes.semifinalists.includes(team))
      bonusPoints += 20;
  }
  return { total: matchPoints + bonusPoints, matchPoints, hits, played, bonusPoints };
}
function officialProjection(projection) {
  const picks = {};
  for (const m of MATCHES) {
    const p = projection.consensus.matchProbs[m.id];
    if (!p)
      continue;
    picks[m.id] = p.home >= p.draw && p.home >= p.away ? "H" : p.away >= p.draw ? "A" : "D";
  }
  const byChampion = [...projection.consensus.teams].sort((a, b) => b.champion - a.champion);
  const bySemi = [...projection.consensus.teams].sort((a, b) => b.semifinal - a.semifinal);
  const byRelegated = [...projection.consensus.teams].sort((a, b) => b.relegated - a.relegated);
  return {
    picks,
    champion: byChampion[0]?.team ?? "Flamengo",
    semifinalists: bySemi.slice(0, 4).map((t) => t.team),
    relegated: byRelegated[0]?.team ?? "Americano"
  };
}
function standingsFromResults(results) {
  const table = new Map(TEAMS.map((t) => [t.name, emptyStanding(t.name)]));
  for (const m of MATCHES) {
    const r = results[m.id];
    if (r)
      applyScore(table, m.home, m.away, r.homeGoals, r.awayGoals);
  }
  const played = new Map;
  for (const m of MATCHES) {
    if (!results[m.id])
      continue;
    played.set(m.home, (played.get(m.home) ?? 0) + 1);
    played.set(m.away, (played.get(m.away) ?? 0) + 1);
  }
  const sortReal = (rows) => [...rows].sort((x, y) => y.pts - x.pts || y.wins - x.wins || y.gf - y.ga - (x.gf - x.ga) || y.gf - x.gf || x.team.localeCompare(y.team));
  const withPlayed = (group) => sortReal(TEAMS.filter((t) => t.group === group).map((t) => table.get(t.name) ?? emptyStanding(t.name)));
  return { A: withPlayed("A"), B: withPlayed("B") };
}
function playedCount(results, team) {
  return MATCHES.filter((m) => results[m.id] && (m.home === team || m.away === team)).length;
}
export {
  AGENTS,
  MATCHES,
  ROUND_WINDOWS,
  TEAMS,
  TEAM_BY_NAME,
  agentRatings,
  defaultContext,
  h2hAdjustment,
  matchProbs,
  officialProjection,
  outcomeOf,
  pickPoints,
  playedCount,
  preTournamentProbs,
  projectAll,
  scoreProjection,
  simulate,
  standingsFromResults
};
