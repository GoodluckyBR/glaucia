/* Perguntas, alternativas e pesos (gerado a partir da versão testada).
   w: pontos por perfil → p=potencial · c=construcao · f=flexivel · e=exploradora
   O peso da categoria (CATEGORY_WEIGHT) multiplica esses pontos. Regras em app.js (computeScore). */
window.MK_DATA = {
 "QUESTIONS": [
  {
   "id": "q1",
   "n": 1,
   "stage": 1,
   "category": "motivacao",
   "title": "Qual dessas situações melhor descreve você hoje?",
   "options": [
    {
     "letter": "A",
     "text": "Trabalho e gostaria de uma renda complementar.",
     "icon": "briefcase",
     "w": {
      "f": 2,
      "c": 1,
      "p": 1
     },
     "reaction": "Uma renda a mais pode abrir muitos caminhos."
    },
    {
     "letter": "B",
     "text": "Cuido da casa ou da família e quero uma atividade remunerada.",
     "icon": "home",
     "w": {
      "f": 3,
      "c": 1
     },
     "reaction": "Conciliar rotina e projetos pessoais é possível — e importa."
    },
    {
     "letter": "C",
     "text": "Estou buscando uma nova oportunidade profissional.",
     "icon": "compass",
     "w": {
      "p": 2,
      "c": 2
     },
     "reaction": "Boa hora para olhar com calma as possibilidades."
    },
    {
     "letter": "D",
     "text": "Já empreendo e quero explorar outra possibilidade.",
     "icon": "rocket",
     "w": {
      "p": 3,
      "c": 1
     },
     "reaction": "Quem já empreende sabe o valor de um bom plano."
    }
   ]
  },
  {
   "id": "q2",
   "n": 2,
   "stage": 1,
   "category": "experiencia",
   "title": "Você já teve experiência com vendas?",
   "options": [
    {
     "letter": "A",
     "text": "Nunca vendi.",
     "icon": "seed",
     "w": {
      "c": 3,
      "e": 1,
      "f": 1
     },
     "reaction": "Todo mundo começa em algum lugar."
    },
    {
     "letter": "B",
     "text": "Já vendi informalmente.",
     "icon": "bag",
     "w": {
      "c": 2,
      "f": 1,
      "p": 1
     },
     "reaction": "Já é um ótimo ponto de partida."
    },
    {
     "letter": "C",
     "text": "Tenho experiência com vendas.",
     "icon": "handshake",
     "w": {
      "p": 3
     },
     "reaction": "Experiência com clientes faz diferença."
    },
    {
     "letter": "D",
     "text": "Já trabalho com produtos de beleza.",
     "icon": "store",
     "w": {
      "p": 3
     },
     "reaction": "Você já conhece esse universo por dentro."
    }
   ]
  },
  {
   "id": "q3",
   "n": 3,
   "stage": 1,
   "category": "disponibilidade",
   "title": "Quanto tempo você conseguiria dedicar semanalmente a uma atividade independente?",
   "options": [
    {
     "letter": "A",
     "text": "Até 5 horas.",
     "icon": "clock-s",
     "w": {
      "f": 3,
      "e": 1
     },
     "reaction": "Dá para começar pequeno e no seu ritmo."
    },
    {
     "letter": "B",
     "text": "De 5 a 10 horas.",
     "icon": "clock-m",
     "w": {
      "f": 2,
      "c": 1
     },
     "reaction": "Um tempo realista para uma atividade paralela."
    },
    {
     "letter": "C",
     "text": "De 10 a 20 horas.",
     "icon": "clock-l",
     "w": {
      "p": 2,
      "c": 2
     },
     "reaction": "Uma boa disponibilidade para se dedicar."
    },
    {
     "letter": "D",
     "text": "Mais de 20 horas.",
     "icon": "clock-xl",
     "w": {
      "p": 3,
      "c": 1
     },
     "reaction": "Muita disponibilidade — isso conta bastante."
    }
   ]
  },
  {
   "id": "q4",
   "n": 4,
   "stage": 1,
   "category": "experiencia",
   "title": "Qual é sua relação com maquiagem e cuidados pessoais?",
   "options": [
    {
     "letter": "A",
     "text": "Adoro e acompanho novidades.",
     "icon": "heart",
     "w": {
      "p": 2,
      "c": 1
     },
     "reaction": "Paixão por beleza é um bom começo de conversa."
    },
    {
     "letter": "B",
     "text": "Gosto, mas conheço pouco.",
     "icon": "sparkles",
     "w": {
      "c": 2,
      "f": 1
     },
     "reaction": "Dá para aprender no caminho."
    },
    {
     "letter": "C",
     "text": "Tenho curiosidade em aprender.",
     "icon": "wand",
     "w": {
      "c": 2,
      "e": 2
     },
     "reaction": "Curiosidade é o primeiro passo para aprender."
    },
    {
     "letter": "D",
     "text": "Já utilizo ou vendo produtos de beleza.",
     "icon": "cart",
     "w": {
      "p": 3
     },
     "reaction": "Você já vive esse universo no dia a dia."
    }
   ]
  },
  {
   "id": "q5",
   "n": 5,
   "stage": 2,
   "category": "desafios",
   "title": "O que mais dificulta começar algo por conta própria?",
   "options": [
    {
     "letter": "A",
     "text": "Não saber por onde começar.",
     "icon": "map",
     "w": {
      "c": 3,
      "e": 1
     },
     "reaction": "Um primeiro passo claro ajuda muito."
    },
    {
     "letter": "B",
     "text": "Medo de não conseguir vender.",
     "icon": "alert",
     "w": {
      "c": 3
     },
     "reaction": "Esse receio é comum — e dá para trabalhar."
    },
    {
     "letter": "C",
     "text": "Falta de tempo.",
     "icon": "timer",
     "w": {
      "f": 3
     },
     "reaction": "Tempo é mesmo o recurso mais disputado."
    },
    {
     "letter": "D",
     "text": "Falta de experiência ou recursos.",
     "icon": "puzzle",
     "w": {
      "c": 2,
      "e": 1,
      "f": 1
     },
     "reaction": "Vale entender com clareza o que realmente é necessário."
    }
   ]
  },
  {
   "id": "q6",
   "n": 6,
   "stage": 2,
   "category": "desafios",
   "title": "O que mais te preocupa ao pensar em empreender?",
   "options": [
    {
     "letter": "A",
     "text": "Não encontrar clientes.",
     "icon": "users",
     "w": {
      "c": 3,
      "e": 1
     },
     "reaction": "Chegar até clientes é um aprendizado de relacionamento."
    },
    {
     "letter": "B",
     "text": "Investir e não conseguir retorno.",
     "icon": "wallet",
     "w": {
      "e": 3,
      "c": 1
     },
     "reaction": "Cuidado com dinheiro é sinal de maturidade."
    },
    {
     "letter": "C",
     "text": "Não ter apoio ou orientação.",
     "icon": "life-buoy",
     "w": {
      "c": 3
     },
     "reaction": "Ter com quem conversar muda tudo."
    },
    {
     "letter": "D",
     "text": "Não conseguir conciliar com minha rotina.",
     "icon": "calendar",
     "w": {
      "f": 3
     },
     "reaction": "Sua rotina precisa caber no plano."
    }
   ]
  },
  {
   "id": "q7",
   "n": 7,
   "stage": 3,
   "category": "motivacao",
   "title": "O que mais te motivaria a começar uma atividade independente?",
   "options": [
    {
     "letter": "A",
     "text": "Ter uma fonte complementar de renda.",
     "icon": "coins",
     "w": {
      "f": 2,
      "p": 1,
      "c": 1
     },
     "reaction": "Um objetivo concreto e legítimo."
    },
    {
     "letter": "B",
     "text": "Construir algo meu.",
     "icon": "flag",
     "w": {
      "p": 3,
      "c": 1
     },
     "reaction": "Construir algo próprio é uma bela motivação."
    },
    {
     "letter": "C",
     "text": "Ter mais autonomia sobre minha rotina.",
     "icon": "sun",
     "w": {
      "f": 2,
      "p": 2
     },
     "reaction": "Autonomia é um valor que pesa."
    },
    {
     "letter": "D",
     "text": "Desenvolver habilidades e conhecer pessoas.",
     "icon": "smile",
     "w": {
      "c": 2,
      "e": 1
     },
     "reaction": "Aprender e se conectar também são ganhos."
    }
   ]
  },
  {
   "id": "q8",
   "n": 8,
   "stage": 3,
   "category": "motivacao",
   "title": "Se você começasse a empreender, o que seria mais importante?",
   "options": [
    {
     "letter": "A",
     "text": "Poder começar aos poucos.",
     "icon": "steps",
     "w": {
      "f": 3,
      "c": 1
     },
     "reaction": "Começar aos poucos é uma estratégia válida."
    },
    {
     "letter": "B",
     "text": "Ter orientação e acompanhamento.",
     "icon": "guide",
     "w": {
      "c": 3
     },
     "reaction": "Acompanhamento acelera o aprendizado."
    },
    {
     "letter": "C",
     "text": "Trabalhar com produtos de que gosto.",
     "icon": "gem",
     "w": {
      "p": 2,
      "c": 1,
      "e": 1
     },
     "reaction": "Gostar do que se oferece é meio caminho andado."
    },
    {
     "letter": "D",
     "text": "Ter possibilidades de crescimento.",
     "icon": "trend",
     "w": {
      "p": 3
     },
     "reaction": "Ter para onde crescer é um bom critério."
    }
   ]
  },
  {
   "id": "q9",
   "n": 9,
   "stage": 3,
   "category": "motivacao",
   "title": "Como você se imagina daqui a um ano?",
   "options": [
    {
     "letter": "A",
     "text": "Com uma renda complementar.",
     "icon": "seed",
     "w": {
      "f": 2,
      "c": 1
     },
     "reaction": "Um objetivo simples e possível de planejar."
    },
    {
     "letter": "B",
     "text": "Com mais experiência e confiança para vender.",
     "icon": "target",
     "w": {
      "c": 3
     },
     "reaction": "Confiança se constrói com prática e orientação."
    },
    {
     "letter": "C",
     "text": "Administrando meu próprio negócio.",
     "icon": "building",
     "w": {
      "p": 3
     },
     "reaction": "Uma visão de longo prazo ajuda a decidir hoje."
    },
    {
     "letter": "D",
     "text": "Explorando uma nova trajetória profissional.",
     "icon": "path",
     "w": {
      "p": 2,
      "e": 1,
      "c": 1
     },
     "reaction": "Novas trajetórias começam com boas perguntas."
    }
   ]
  },
  {
   "id": "q10",
   "n": 10,
   "stage": 4,
   "category": "interesse",
   "title": "Qual seria seu maior incentivo para dar o primeiro passo?",
   "options": [
    {
     "letter": "A",
     "text": "Entender como funciona a oportunidade.",
     "icon": "book",
     "w": {
      "e": 2,
      "c": 1,
      "p": 1
     },
     "reaction": "Entender o modelo antes de decidir é sensato."
    },
    {
     "letter": "B",
     "text": "Conhecer os custos e as condições.",
     "icon": "tag",
     "w": {
      "e": 2,
      "c": 1,
      "f": 1
     },
     "reaction": "Transparência sobre custos é essencial."
    },
    {
     "letter": "C",
     "text": "Conversar com alguém experiente.",
     "icon": "chat",
     "w": {
      "c": 2,
      "p": 1
     },
     "reaction": "Uma conversa franca esclarece muita coisa."
    },
    {
     "letter": "D",
     "text": "Receber orientações práticas para começar.",
     "icon": "list",
     "w": {
      "p": 2,
      "c": 2
     },
     "reaction": "Prática e passo a passo — combina com você."
    }
   ]
  },
  {
   "id": "q11",
   "n": 11,
   "stage": 4,
   "category": "momento",
   "title": "Quando você gostaria de conhecer melhor uma oportunidade de empreender?",
   "options": [
    {
     "letter": "A",
     "text": "O quanto antes.",
     "icon": "zap",
     "w": {
      "p": 3,
      "c": 1
     },
     "reaction": "Vontade de avançar — anotado."
    },
    {
     "letter": "B",
     "text": "Nas próximas semanas.",
     "icon": "week",
     "w": {
      "p": 2,
      "c": 2
     },
     "reaction": "Um prazo próximo e realista."
    },
    {
     "letter": "C",
     "text": "Nos próximos meses.",
     "icon": "moon",
     "w": {
      "c": 1,
      "e": 2,
      "f": 1
     },
     "reaction": "Sem pressa: cada coisa no seu tempo."
    },
    {
     "letter": "D",
     "text": "Estou apenas conhecendo possibilidades.",
     "icon": "eye",
     "w": {
      "e": 3
     },
     "reaction": "Conhecer possibilidades também é válido."
    }
   ]
  },
  {
   "id": "q12",
   "n": 12,
   "stage": 4,
   "category": "interesse",
   "title": "Você gostaria de conversar com a Gláucia para saber como funciona a consultoria independente Mary Kay?",
   "options": [
    {
     "letter": "A",
     "text": "Sim, quero conversar.",
     "icon": "check",
     "w": {
      "p": 3,
      "c": 1
     },
     "reaction": "Perfeito! Vamos preparar o seu resultado."
    },
    {
     "letter": "B",
     "text": "Talvez, quero entender melhor primeiro.",
     "icon": "maybe",
     "w": {
      "c": 2,
      "e": 2
     },
     "reaction": "Tudo bem — você vai entender melhor logo a seguir."
    },
    {
     "letter": "C",
     "text": "Ainda estou pesquisando.",
     "icon": "search",
     "w": {
      "e": 3
     },
     "reaction": "Pesquisar é o caminho certo."
    },
    {
     "letter": "D",
     "text": "Não tenho interesse neste momento.",
     "icon": "pause",
     "w": {
      "e": 4
     },
     "reaction": "Sem problema algum — você ainda recebe seu resultado."
    }
   ]
  }
 ],
 "CATEGORY_WEIGHT": {
  "disponibilidade": 1.5,
  "experiencia": 1,
  "motivacao": 1,
  "desafios": 1,
  "interesse": 2,
  "momento": 1.5
 },
 "STAGES": [
  {
   "n": 1,
   "label": "Sua situação"
  },
  {
   "n": 2,
   "label": "Seus desafios"
  },
  {
   "n": 3,
   "label": "Seus desejos"
  },
  {
   "n": 4,
   "label": "Seu momento"
  }
 ]
};
