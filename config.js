/* ==========================================================================
   CONFIGURAÇÃO — é só este arquivo que precisa ser editado.
   Campos vazios ('') = pendente (a página continua funcionando sem eles).
   ========================================================================== */
window.QUIZ_CONFIG = {
  consultantName: 'Gláucia Almeida Abreu',
  consultantFirstName: 'Gláucia',
  role: 'Consultora de Beleza Independente Mary Kay',

  /* WhatsApp da Gláucia: só dígitos, com DDI + DDD. Ex.: '5511999999999'  ← PENDENTE */
  whatsappNumber: '',

  /* Fotos reais (colocar os arquivos na pasta /media e informar o caminho). Vazio = moldura com "G". */
  photos: {
    hero: '',          // ex.: 'media/glaucia-hero.jpg'
    presentation: '',  // ex.: 'media/glaucia-apresentacao.jpg'
    result: ''         // ex.: 'media/glaucia-resultado.jpg'
  },

  /* Vídeo de boas-vindas (45–90 s), opcional. Vazio = espaço reservado "em breve". */
  welcomeVideo: {
    src: '',           // ex.: 'media/boas-vindas.mp4'
    poster: '',
    captions: ''       // ex.: 'media/boas-vindas.pt-BR.vtt'
  },

  /* Apresentação pessoal curta (a Gláucia deve revisar). */
  bio: 'Sou consultora de beleza independente Mary Kay. Gosto de conversar com calma, explicar como a atividade funciona de verdade — inclusive custos e esforço — e ajudar cada mulher a decidir se faz sentido para a sua realidade.',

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
