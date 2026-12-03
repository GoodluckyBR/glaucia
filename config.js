/* ==========================================================================
   CONFIGURAÇÃO — é só este arquivo que precisa ser editado.
   Campos vazios ('') = pendente (a página continua funcionando sem eles).
   ========================================================================== */
window.QUIZ_CONFIG = {
  consultantName: 'Gláucia Almeida Abreu',
  consultantFirstName: 'Gláucia',
  role: 'Consultora de Beleza Independente Mary Kay',

  /* WhatsApp da Gláucia: só dígitos, com DDI + DDD. Para trocar o número, edite só esta linha. */
  whatsappNumber: '5535910207795', // +55 35 91020-7795
  /* Mensagem pré-preenchida. {nome} é trocado pelo nome digitado no quiz. */
  whatsappMessage: 'Olá, Gláucia! Meu nome é {nome}, acabei de responder ao quiz e gostaria de saber mais sobre a oportunidade de me tornar uma consultora Mary Kay! 💖',

  /* Fotos reais (colocar os arquivos na pasta /media e informar o caminho). Vazio = moldura com "G". */
  photos: {
    hero: 'media/glaucia-hero.jpg',
    presentation: '',  // ex.: 'media/glaucia-apresentacao.jpg'
    result: 'media/glaucia-rosto.jpg' // recorte quadrado do rosto (topo da página de resultado)
  },

  /* VSL (VTurb), na tela "Seu perfil está pronto!". Para trocar o vídeo, edite o id e o script do embed.
     Deixe playerId vazio para usar welcomeVideo (abaixo). */
  vsl: {
    playerId: 'vid-6b0ad209ab7734cc998b0947',
    script: 'https://scripts.converteai.net/3ef3239d-97b7-4dbc-b1fd-e274a4fc633d/players/6b0ad209ab7734cc998b0947/v4/player.js',
    buttonDelaySeconds: 30 // segundos na tela do vídeo até os botões aparecerem (0 = na hora)
  },

  /* Vídeo próprio (arquivo), usado só se vsl.playerId estiver vazio. Vazio = espaço reservado "em breve". */
  welcomeVideo: {
    src: '',           // ex.: 'media/boas-vindas.mp4'
    poster: '',
    captions: ''       // ex.: 'media/boas-vindas.pt-BR.vtt'
  },

  /* Pixel da Meta (só o ID). Só carrega depois que a visitante aceita os cookies. Vazio = sem Pixel e sem aviso. */
  metaPixelId: '2247808162786605',

  /* Apresentação pessoal curta, na página de resultado (a Gláucia deve revisar). */
  bio: 'Eu explico com calma como a atividade funciona e ajudo você a decidir se ela combina com a sua realidade.',

  /* Custos e condições — preencher SOMENTE com valor confirmado pela Gláucia/material oficial vigente.
     Vazio = o FAQ diz que o valor atualizado é informado na conversa. */
  entryCost: '',       // ex.: 'R$ 000,00 (kit inicial, conforme tabela vigente)'

  /* Privacidade */
  privacyEmail: '',    // e-mail para pedidos de exclusão de dados  ← PENDENTE
  retentionMonths: 12, // confirmar com a Gláucia

  /* Captura de lead (OPCIONAL). Sem endpoint, o quiz só pergunta o primeiro nome e nada é enviado a servidor.
     Com endpoint (ex.: Formspree, Google Apps Script, Make/Zapier webhook), aparece o formulário completo
     (nome, WhatsApp, cidade/UF, e-mail, consentimento) e os dados são enviados por POST JSON. */
  leadEndpoint: ''
};
