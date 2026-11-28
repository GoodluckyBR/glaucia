/* ==========================================================================
   Quiz "Descubra seu perfil de empreendedora" — Gláucia Almeida Abreu
   Página estática (HTML + CSS + JS puro). Sem servidor, sem banco.
   Seções: 1 dados · 2 pontuação · 3 conteúdo do resultado · 4 estado · 5 telas · 6 eventos
   ========================================================================== */
(function () {
  'use strict';
  var C = window.QUIZ_CONFIG;
  var D = window.MK_DATA;
  var Q = D.QUESTIONS;
  var TOTAL = Q.length;
  var VERSION = 'mk-quiz-static-v1';
  var STORE = 'mk_quiz_static_v1';
  var KEYS = ['p', 'c', 'f', 'e'];
  var PROFILE_NAME = { p: 'Empreendedora em Potencial', c: 'Empreendedora em Construção', f: 'Empreendedora de Rotina Flexível', e: 'Exploradora de Possibilidades' };

  var CONSENT_TEXT = 'Autorizo Gláucia Almeida Abreu a entrar em contato comigo por WhatsApp sobre meu resultado e a oportunidade de consultoria independente Mary Kay.';
  var MARKETING_TEXT = 'Opcional: aceito receber novidades e conteúdos sobre beleza e empreendedorismo. Posso cancelar quando quiser.';

  /* ───────────────────────── 2. PONTUAÇÃO (transparente) ─────────────────────────
     1) Cada alternativa soma pontos (0–4) para os 4 perfis (w, em data.js).
     2) Os pontos são multiplicados pelo peso da categoria da pergunta:
        disponibilidade 1,5 · experiência 1 · motivação 1 · desafios 1 · interesse 2 · momento 1,5.
     3) Vence o perfil com mais pontos. Empate: mais pontos em interesse+momento; depois ordem TIE.
     4) Travas: Q12=D → Exploradora · Q12=C e Q11=D → Exploradora ·
        "Potencial" exige Q11 e Q12 em A/B; senão cai para o 2º colocado.
     Perfis são categorias orientativas — não são teste psicológico nem avaliação oficial. */
  var TIE = ['e', 'f', 'c', 'p']; // do mais conservador ao mais engajado
  function isLetter(v) { return v === 'A' || v === 'B' || v === 'C' || v === 'D'; }

  function computeScore(a) {
    var tot = { p: 0, c: 0, f: 0, e: 0 }, rdy = { p: 0, c: 0, f: 0, e: 0 };
    Q.forEach(function (q) {
      var l = a[q.id]; if (!isLetter(l)) return;
      var o = q.options.filter(function (x) { return x.letter === l; })[0];
      var wt = D.CATEGORY_WEIGHT[q.category];
      KEYS.forEach(function (k) {
        var pts = (o.w[k] || 0) * wt;
        tot[k] += pts;
        if (q.category === 'interesse' || q.category === 'momento') rdy[k] += pts;
      });
    });
    var ranked = KEYS.slice().sort(function (x, y) {
      return tot[y] - tot[x] || rdy[y] - rdy[x] || TIE.indexOf(y) - TIE.indexOf(x);
    });
    var p = ranked[0], q11 = a.q11, q12 = a.q12;
    if (q12 === 'D' || (q12 === 'C' && q11 === 'D')) p = 'e';
    else if (p === 'p' && !((q11 === 'A' || q11 === 'B') && (q12 === 'A' || q12 === 'B'))) p = ranked.filter(function (k) { return k !== 'p'; })[0];
    var level = q12 === 'D' ? 'nenhum' : (q12 === 'A' && (q11 === 'A' || q11 === 'B')) ? 'alto' : (q12 === 'A' || q12 === 'B') ? 'medio' : 'baixo';
    return { profile: p, totals: tot, interest: level };
  }

  /* ───────────────────────── 3. CONTEÚDO DO RESULTADO ───────────────────────── */
  var PROFILES = {
    p: {
      short: 'Você demonstra interesse, disponibilidade e vontade de conhecer a oportunidade de perto.',
      description: 'Suas respostas mostram interesse real, tempo para se dedicar e disposição para conhecer a oportunidade. Isso não é garantia de resultado — mas indica que uma conversa objetiva sobre como a atividade funciona pode fazer sentido para você agora.',
      recommendation: 'Reserve um momento para conversar com a Gláucia, leve suas dúvidas por escrito (custos, rotina, forma de vender, prazos) e compare com o que você tem de tempo e de metas. Só decida depois de conhecer todas as condições.'
    },
    c: {
      short: 'Você tem interesse real e está em busca de orientação e de mais confiança para começar.',
      description: 'Há interesse genuíno nas suas respostas, e você também sabe que gostaria de apoio para dar os primeiros passos. É um perfil comum: quem se identifica costuma valorizar explicações claras, acompanhamento e a possibilidade de aprender na prática.',
      recommendation: 'Peça para a Gláucia explicar o passo a passo inicial: como é o primeiro mês, que tipo de apoio existe e quais habilidades você pode desenvolver. Comece por perguntas simples — não é preciso ter tudo resolvido antes de conversar.'
    },
    f: {
      short: 'Você quer conciliar outras responsabilidades com uma atividade independente.',
      description: 'Suas respostas indicam que a sua rotina (trabalho, casa, família) precisa caber no plano. Atividades independentes permitem organizar os próprios horários, mas o resultado depende do tempo dedicado, das vendas e dos custos envolvidos.',
      recommendation: 'Antes de qualquer decisão, desenhe o seu tempo real: quantas horas por semana são possíveis sem sacrificar o que já é prioridade. Leve esse número para a conversa e peça exemplos honestos de como outras consultoras organizam a rotina.'
    },
    e: {
      short: 'Você está pesquisando e ainda precisa entender melhor o modelo de negócio.',
      description: 'Você ainda está conhecendo as possibilidades — e isso é totalmente legítimo. Escolher empreender exige informação de qualidade, e o melhor primeiro passo costuma ser entender como o modelo funciona, o que exige de você e quais são os custos.',
      recommendation: 'Use as perguntas frequentes desta página e anote o que ainda não ficou claro. Se quiser, converse com a Gláucia sem compromisso apenas para tirar dúvidas; se preferir, volte quando se sentir pronta.'
    }
  };

  function is(a, id) {
    if (!a[id]) return 0;
    for (var i = 1; i < arguments.length; i++) if (a[id] === arguments[i]) return 1;
    return 0;
  }
  var STRENGTHS = [
    { t: 'Afinidade com o universo da beleza', d: 'Gostar do que se apresenta ajuda a conversar com naturalidade e a manter a constância.', s: function (a) { return is(a, 'q4', 'A', 'D') * 2 + is(a, 'q8', 'C'); } },
    { t: 'Experiência com vendas e clientes', d: 'Quem já vendeu entende atendimento, negociação e acompanhamento de clientes.', s: function (a) { return is(a, 'q2', 'C', 'D') * 2 + is(a, 'q2', 'B') + is(a, 'q4', 'D'); } },
    { t: 'Disponibilidade para se dedicar', d: 'Ter tempo para a atividade é um dos fatores que mais influenciam a rotina de trabalho.', s: function (a) { return is(a, 'q3', 'C', 'D') * 2; } },
    { t: 'Vontade de construir algo próprio', d: 'Ter um propósito claro sustenta a motivação nos dias em que o ritmo é mais lento.', s: function (a) { return is(a, 'q7', 'B') * 2 + is(a, 'q9', 'C') * 2 + is(a, 'q1', 'D'); } },
    { t: 'Abertura para aprender', d: 'Curiosidade e vontade de receber orientação aceleram qualquer começo.', s: function (a) { return is(a, 'q4', 'C') + is(a, 'q8', 'B') + is(a, 'q9', 'B') + is(a, 'q10', 'D') + is(a, 'q2', 'A'); } },
    { t: 'Realismo para começar aos poucos', d: 'Planejar um começo no seu ritmo ajuda a testar a atividade sem desequilibrar a rotina.', s: function (a) { return is(a, 'q8', 'A') * 2 + is(a, 'q3', 'A', 'B') + is(a, 'q9', 'A') + is(a, 'q1', 'A', 'B'); } },
    { t: 'Disposição para dar o primeiro passo', d: 'Querer conhecer a oportunidade de perto mostra iniciativa para buscar informação.', s: function (a) { return is(a, 'q11', 'A', 'B') * 2 + is(a, 'q12', 'A') * 2 + is(a, 'q10', 'C', 'D'); } },
    { t: 'Visão de crescimento', d: 'Olhar para o futuro ajuda a transformar uma atividade em um projeto de longo prazo.', s: function (a) { return is(a, 'q8', 'D') * 2 + is(a, 'q9', 'C', 'D') + is(a, 'q1', 'C', 'D'); } },
    { t: 'Interesse em pessoas e conexões', d: 'Relacionamento é a base de qualquer atividade de venda consultiva.', s: function (a) { return is(a, 'q7', 'D') * 2 + is(a, 'q4', 'A') + is(a, 'q9', 'B'); } },
    { t: 'Cuidado ao decidir', d: 'Querer entender custos e condições antes de começar é um sinal de maturidade financeira.', s: function (a) { return is(a, 'q6', 'B') * 2 + is(a, 'q10', 'A', 'B') * 2 + is(a, 'q12', 'B', 'C'); } }
  ];
  function pickStrengths(a) {
    return STRENGTHS.map(function (s, i) { return { s: s, sc: s.s(a), i: i }; })
      .sort(function (x, y) { return y.sc - x.sc || x.i - y.i; }).slice(0, 2).map(function (x) { return x.s; });
  }

  var CHALLENGES = {
    comecar: ['Definir por onde começar', 'Transforme a dúvida em três perguntas objetivas para a conversa: como funciona, quanto custa e o que muda na minha rotina.'],
    confianca: ['Ganhar confiança para vender', 'A confiança costuma crescer com prática e orientação. Pergunte como são os primeiros atendimentos e que tipo de apoio existe.'],
    tempo: ['Encaixar a atividade na sua rotina', 'Defina quantas horas semanais são realmente possíveis e peça exemplos de como organizar esse tempo sem sobrecarga.'],
    recursos: ['Começar com os recursos que você tem', 'Peça uma lista clara do que é necessário no início (custos, materiais, tempo) e avalie o que cabe hoje no seu orçamento.'],
    clientes: ['Chegar até as primeiras clientes', 'Comece pela sua rede de contatos e pelo atendimento próximo. Pergunte à Gláucia como ela constrói e mantém clientes.'],
    retorno: ['Entender investimento e retorno com clareza', 'Não existe retorno garantido. Peça todos os custos e simule cenários realistas antes de decidir.'],
    apoio: ['Contar com orientação desde o início', 'Pergunte como funciona o acompanhamento, quais treinamentos existem e o que você pode esperar de suporte.']
  };
  var Q5 = { A: 'comecar', B: 'confianca', C: 'tempo', D: 'recursos' };
  var Q6 = { A: 'clientes', B: 'retorno', C: 'apoio', D: 'tempo' };
  function pickChallenge(a) {
    var sc = {}, k5 = Q5[a.q5], k6 = Q6[a.q6];
    if (k5) sc[k5] = (sc[k5] || 0) + 1;
    if (k6) sc[k6] = (sc[k6] || 0) + 1.01; // empate: a preocupação (Q6) vence
    var id = Object.keys(sc).sort(function (x, y) { return sc[y] - sc[x]; })[0] || 'comecar';
    return CHALLENGES[id];
  }

  var GOAL = { A: 'ter uma fonte complementar de renda', B: 'construir algo meu', C: 'ter mais autonomia sobre minha rotina', D: 'desenvolver habilidades e conhecer pessoas' };
  function goalFor(a) { return a.q7 ? GOAL[a.q7] : 'conhecer melhor a oportunidade'; }

  var SITUATION = { A: 'já trabalha e quer uma renda complementar', B: 'cuida da casa ou da família e quer uma atividade remunerada', C: 'busca uma nova oportunidade profissional', D: 'já empreende e quer explorar outra possibilidade' };
  var TIME = { A: 'até 5 horas por semana', B: 'de 5 a 10 horas por semana', C: 'de 10 a 20 horas por semana', D: 'mais de 20 horas por semana' };
  /* Ramificação: textos entre etapas mudam conforme as respostas já dadas. */
  function stageIntro(stage, a) {
    if (stage === 2) {
      var parts = [a.q1 && 'Você ' + SITUATION[a.q1], a.q3 && 'pode dedicar ' + TIME[a.q3]].filter(Boolean).join(' e ');
      return ['Agora vamos ver o que pode dificultar o começo', (parts ? parts + '. ' : '') + 'Vamos olhar para o que costuma pesar na hora de começar — sem julgamento.'];
    }
    if (stage === 3) {
      var exp = a.q2 === 'A' ? 'Quem começa do zero também tem espaço para aprender.' : a.q2 === 'B' ? 'Sua vivência informal com vendas já conta.' : 'Sua experiência com vendas é um ponto de partida importante.';
      return ['Agora, o que você deseja construir', exp + ' Agora conte o que te move e como você se imagina mais à frente.'];
    }
    var m = (a.q8 === 'B' || a.q5 === 'A' || a.q6 === 'C') ? 'Você valoriza orientação e acompanhamento — vale perguntar sobre isso na conversa.'
      : (a.q8 === 'A' || a.q6 === 'D') ? 'Você quer começar aos poucos e no seu ritmo — isso também entra no seu resultado.'
      : 'Já temos bastante sobre você para montar o seu perfil.';
    return ['Última etapa: o seu momento', m + ' Faltam só três perguntas.'];
  }
  var AFTER_Q6 = 'Começar algo novo pode trazer dúvidas. Por isso, conhecer sua realidade é importante antes de escolher seu próximo passo.';
  function q12Lead(a) {
    if (a.q11 === 'D') return 'Você disse que está conhecendo possibilidades — a conversa é sempre opcional e sem compromisso.';
    if (a.q11 === 'A') return 'Você quer conhecer a oportunidade o quanto antes. Veja se quer conversar com a Gláucia.';
    return '';
  }

  function whatsappUrl(name) {
    if (!C.whatsappNumber) return '';
    /* Só o nome vai na mensagem (modelo em config.js). Nunca telefone, e-mail ou respostas. */
    var t = (C.whatsappMessage || 'Olá, Gláucia! Meu nome é {nome}, acabei de responder ao quiz e gostaria de saber mais sobre a oportunidade de me tornar uma consultora Mary Kay! 💖').replace(/\{nome\}/g, name || 'uma interessada');
    return 'https://wa.me/' + String(C.whatsappNumber).replace(/\D/g, '') + '?text=' + encodeURIComponent(t);
  }

  var ENTRY = C.entryCost
    ? 'O investimento inicial informado é: ' + C.entryCost + '. Os valores podem mudar; a Gláucia confirma a tabela vigente com você antes de qualquer decisão.'
    : 'O valor do investimento inicial varia conforme a tabela vigente da Mary Kay. A Gláucia informa o valor atualizado e exato, por escrito, na conversa — sem compromisso.';
  var FAQ = [
    ['O que é uma Consultora de Beleza Independente?', 'É uma pessoa que atua por conta própria, revendendo produtos Mary Kay e atendendo clientes. Não é emprego: não há salário, carteira assinada ou vínculo empregatício.'],
    ['Existe renda garantida?', 'Não. Os resultados dependem das suas vendas, do tempo que você dedica, dos custos da atividade e do seu relacionamento com clientes. Qualquer pessoa que prometa ganhos garantidos não está sendo transparente.'],
    ['Quanto custa para começar?', ENTRY],
    ['Quais são as despesas depois de começar?', 'Costuma haver gastos com produtos para revenda e atendimento (por exemplo, estoque de pedidos, amostras e deslocamentos). Pergunte à Gláucia a lista completa e atual antes de decidir.'],
    ['Quais são as condições para participar?', 'As condições, regras e documentos exigidos são definidos pela Mary Kay e podem mudar. A Gláucia explica o que está vigente. Este quiz não é um processo seletivo e não garante aprovação ou contratação.'],
    ['Preciso ter experiência com vendas ou maquiagem?', 'Não é obrigatório. Experiência ajuda, mas muita gente começa aprendendo. O que importa é entender se o modelo combina com seu perfil e sua rotina.'],
    ['Quanto tempo preciso dedicar?', 'Você define o seu ritmo, mas o resultado costuma acompanhar a dedicação. Faça as contas do seu tempo semanal antes de decidir.'],
    ['O quiz é uma avaliação oficial da Mary Kay?', 'Não. O quiz é uma conversa orientativa criada pela Gláucia. Os perfis são categorias de apoio à reflexão — não são teste psicológico nem avaliação oficial.'],
    ['O que acontece com os meus dados?', 'Leia a Política de Privacidade (link no rodapé): ela explica finalidade, prazo de guarda e como pedir exclusão.']
  ];

  /* ───────────────────────── 4. ESTADO (progresso salvo no navegador) ───────────────────────── */
  var STEPS = ['hero', 'q1', 'name', 'q2', 'q3', 'q4', 'intro2', 'q5', 'q6', 'msg6', 'q7', 'q8', 'q9', 'intro4', 'q10', 'q11', 'q12', 'ready', 'lead', 'result'];
  var $ = function (s) { return document.querySelector(s); };
  var main = $('#main'), top = $('#top');

  function uuid() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16); });
  }
  function fresh() { return { v: VERSION, sid: uuid(), step: 'hero', answers: {}, name: '', done: false, t: Date.now() }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (!s || s.v !== VERSION || Date.now() - s.t > 14 * 864e5) return fresh();
      return s;
    } catch (e) { return fresh(); }
  }
  var S = load();
  function save() { try { S.t = Date.now(); localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* modo privado */ } }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function answeredCount() { return Q.filter(function (q) { return S.answers[q.id]; }).length; }
  function complete() { return answeredCount() === TOTAL; }

  /* ───────────────────────── 6. EVENTOS / ORIGEM (sem dados pessoais) ───────────────────────── */
  var origin = (function () {
    try {
      var c = sessionStorage.getItem('mk_origin');
      if (c) return JSON.parse(c);
      var q = new URLSearchParams(location.search), o = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { if (q.get(k)) o[k] = q.get(k).slice(0, 120); });
      if (document.referrer) { try { var r = new URL(document.referrer); if (r.host !== location.host) o.referrer = (r.origin + r.pathname).slice(0, 300); } catch (e) { /* ignora */ } }
      sessionStorage.setItem('mk_origin', JSON.stringify(o));
      return o;
    } catch (e) { return {}; }
  })();
  /* Envia para o dataLayer (GTM/Pixel/GA4) — apenas códigos genéricos de pergunta/letra/perfil. */
  function track(event, data) {
    var p = { event: 'mk_' + event, quizVersion: VERSION, sessionId: S.sid };
    for (var k in origin) if (k.indexOf('utm_') === 0) p[k] = origin[k];
    for (var k2 in (data || {})) p[k2] = data[k2];
    (window.dataLayer = window.dataLayer || []).push(p);
    try { window.dispatchEvent(new CustomEvent('mk:quiz', { detail: p })); } catch (e) { /* noop */ }
    pixelEvent(event);
  }

  /* ── Pixel da Meta (só com consentimento) ──
     À Meta vai apenas o nome do evento: nunca nome, respostas ou perfil. */
  var PIXEL_ID = String(C.metaPixelId || '').replace(/\D/g, ''), CONSENT_KEY = 'mk_consent_v1';
  var PIXEL_EVENTS = { quiz_started: ['trackCustom', 'QuizStart'], quiz_completed: ['trackCustom', 'QuizComplete'], whatsapp_click: ['track', 'Contact'] };
  var consent = '';
  try { consent = localStorage.getItem(CONSENT_KEY) || ''; } catch (e) { /* modo privado */ }

  function pixelEvent(event) {
    var m = PIXEL_EVENTS[event];
    if (m && consent === 'yes' && window.fbq) window.fbq(m[0], m[1]);
  }
  function loadPixel() {
    if (!PIXEL_ID) return;
    if (window.fbq) { window.fbq('consent', 'grant'); return; }
    /* Código base oficial do Meta Pixel */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* Desliga a coleta automática: sem isso o Pixel envia o texto dos botões clicados (aqui, as respostas). */
    window.fbq('set', 'autoConfig', false, PIXEL_ID);
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }
  function showConsent(show) {
    var box = document.getElementById('consent');
    box.hidden = !show;
    document.body.style.paddingBottom = show ? box.offsetHeight + 'px' : '';
  }
  function setConsent(value) {
    consent = value;
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* modo privado */ }
    showConsent(false);
    if (value === 'yes') loadPixel();
    else if (window.fbq) {
      window.fbq('consent', 'revoke');
      document.cookie = '_fbp=; Max-Age=0; path=/';
      document.cookie = '_fbp=; Max-Age=0; path=/; domain=.' + location.hostname.replace(/^www\./, '');
    }
  }
  function initConsent() {
    if (!PIXEL_ID) return;
    document.getElementById('cookie-prefs').hidden = false;
    if (consent === 'yes') loadPixel(); else if (consent !== 'no') showConsent(true);
  }

  /* ───────────────────────── 5. TELAS ───────────────────────── */
  var timer, locked = false, dir = 'fwd';

  function photo(src, alt, cls) {
    return '<div class="portrait ' + (cls || '') + '">' + (src
      ? '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">'
      : '<div class="portrait__ph" role="img" aria-label="' + esc(alt) + '"><span>G</span><i></i></div>') + '</div>';
  }
  var ART = {
    lip: '<svg class="art art--lip" viewBox="0 0 60 130" aria-hidden="true"><defs><linearGradient id="a1" x1="0" x2="1"><stop offset="0" stop-color="#B80061"/><stop offset=".5" stop-color="#E8338F"/><stop offset="1" stop-color="#C4006A"/></linearGradient><linearGradient id="a2" x1="0" x2="1"><stop offset="0" stop-color="#C9A36B"/><stop offset=".5" stop-color="#F1DDB0"/><stop offset="1" stop-color="#B88E55"/></linearGradient><linearGradient id="a3" x1="0" x2="1"><stop offset="0" stop-color="#1B1920"/><stop offset=".5" stop-color="#3A3643"/><stop offset="1" stop-color="#1B1920"/></linearGradient></defs><path d="M18 62V30c0-9 4-18 12-22 8 4 12 13 12 22v32z" fill="url(#a1)"/><rect x="14" y="60" width="32" height="12" rx="3" fill="url(#a2)"/><rect x="12" y="72" width="36" height="52" rx="5" fill="url(#a3)"/><rect x="12" y="92" width="36" height="4" fill="url(#a2)"/><rect x="17" y="76" width="4" height="44" rx="2" fill="#fff" opacity=".12"/></svg>',
    compact: '<svg class="art art--compact" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="b1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7B6D0"/><stop offset="1" stop-color="#D50072"/></linearGradient><linearGradient id="b2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1F5"/><stop offset="1" stop-color="#F8DCE6"/></linearGradient></defs><circle cx="60" cy="60" r="54" fill="url(#b1)"/><circle cx="60" cy="60" r="54" fill="none" stroke="#F1DDB0" stroke-width="2"/><circle cx="60" cy="60" r="38" fill="url(#b2)"/><path d="M38 48c6-12 22-16 34-9" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"/></svg>',
    bottle: '<svg class="art art--bottle" viewBox="0 0 80 120" aria-hidden="true"><defs><linearGradient id="c1" x1="0" x2="1"><stop offset="0" stop-color="#F8DCE6"/><stop offset=".5" stop-color="#FFF8FA"/><stop offset="1" stop-color="#F2C2D6"/></linearGradient><linearGradient id="c2" x1="0" x2="1"><stop offset="0" stop-color="#C9A36B"/><stop offset=".5" stop-color="#F1DDB0"/><stop offset="1" stop-color="#B88E55"/></linearGradient></defs><rect x="31" y="6" width="18" height="20" rx="3" fill="url(#c2)"/><rect x="35" y="26" width="10" height="9" fill="#EBC9D7"/><rect x="10" y="35" width="60" height="78" rx="16" fill="url(#c1)" stroke="#E9B5CB"/><rect x="22" y="58" width="36" height="34" rx="8" fill="#D50072" opacity=".12"/><circle cx="40" cy="75" r="7" fill="#D50072" opacity=".5"/><path d="M18 48v50" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>',
    brush: '<svg class="art art--brush" viewBox="0 0 40 140" aria-hidden="true"><defs><linearGradient id="d1" x1="0" x2="1"><stop offset="0" stop-color="#E8338F"/><stop offset="1" stop-color="#B80061"/></linearGradient><linearGradient id="d2" x1="0" x2="1"><stop offset="0" stop-color="#C9A36B"/><stop offset=".5" stop-color="#F1DDB0"/><stop offset="1" stop-color="#B88E55"/></linearGradient></defs><path d="M20 4c9 8 12 22 9 38H11C8 26 11 12 20 4z" fill="#F8DCE6" stroke="#E9B5CB"/><rect x="11" y="42" width="18" height="20" rx="2" fill="url(#d2)"/><path d="M13 62h14l-3 70a4 4 0 0 1-8 0z" fill="url(#d1)"/></svg>'
  };

  function topbar(q) {
    var stage = q ? 'Etapa ' + q.stage + ' de 4 · ' + D.STAGES[q.stage - 1].label : 'Descubra seu perfil de empreendedora';
    var count = q ? '<span class="topbar__count">Pergunta ' + q.n + ' de ' + TOTAL + '</span>' : '';
    return '<div class="topbar__row"><button type="button" class="iconbtn" data-a="back" aria-label="Voltar">' + icon('back', 20) + '</button>' +
      '<div class="topbar__meta"><span class="topbar__stage">' + esc(stage) + '</span>' + count + '</div>' +
      '<button type="button" class="textbtn" data-a="restart">Recomeçar</button></div>' +
      '<div class="progress" role="progressbar" aria-label="Progresso do quiz" aria-valuemin="0" aria-valuemax="' + TOTAL + '" aria-valuenow="' + answeredCount() + '"><i style="width:' + (answeredCount() / TOTAL * 100) + '%"></i></div>';
  }

  function viewHero() {
    var n = answeredCount(), partial = n > 0 && !S.done;
    return '<section class="hero" aria-labelledby="h1"><div class="hero__copy">' +
      '<p class="brandline"><span>' + esc(C.consultantName) + '</span> · ' + esc(C.role) + '</p>' +
      '<p class="eyebrow">Descubra seu perfil de empreendedora</p>' +
      '<h1 id="h1" class="hero__title" tabindex="-1">Você tem o perfil para transformar sua paixão por beleza em uma <em>oportunidade de renda?</em></h1>' +
      '<p class="hero__sub">Descubra, em poucos minutos, qual caminho combina com a sua realidade para começar a empreender no universo da beleza.</p>' +
      '<ul class="benefits"><li><span>' + icon('sparkles', 18) + '</span>Descubra seus pontos fortes.</li><li><span>' + icon('compass', 18) + '</span>Entenda quais desafios precisa superar.</li><li><span>' + icon('target', 18) + '</span>Conheça possibilidades para começar.</li></ul>' +
      (partial ? '<div class="resume" role="group" aria-label="Retomar quiz"><p>' + (n < TOTAL ? 'Você parou na pergunta ' + (n + 1) + ' de ' + TOTAL + '.' : 'Seu perfil está pronto — falta só ver o resultado.') + '</p><div><button type="button" class="btn btn--soft" data-a="resume">Continuar de onde parei</button><button type="button" class="textbtn" data-a="restart">Recomeçar</button></div></div>' : '') +
      '<button type="button" class="btn btn--primary btn--xl" data-a="start">DESCOBRIR MEU PERFIL ' + icon('arrow', 20) + '</button>' +
      '<p class="support">Teste gratuito • Resultado personalizado • Sem compromisso</p>' +
      (S.done ? '<button type="button" class="textbtn" data-a="result">Ver o resultado do meu último teste</button>' : '') +
      '</div><aside class="hero__visual" aria-label="Atendimento conduzido por ' + esc(C.consultantName) + '"><div class="hero__arch">' + photo(C.photos.hero, 'Foto de ' + C.consultantName) + '</div>' +
      ART.lip + ART.compact + ART.bottle + ART.brush +
      '<p class="hero__caption">Atendimento conduzido por <strong>' + esc(C.consultantName) + '</strong><br>' + esc(C.role) + '</p></aside></section>';
  }

  function viewQuestion(q) {
    var sel = S.answers[q.id];
    var hint = q.id === 'q12' && q12Lead(S.answers) ? '<p class="q-hint">' + esc(q12Lead(S.answers)) + '</p>' : '';
    return '<section class="card card--q" aria-labelledby="h1"><p class="eyebrow">Pergunta ' + q.n + '</p>' +
      '<h1 id="h1" class="q-title" tabindex="-1">' + esc(q.title) + '</h1>' + hint +
      '<div class="options" role="radiogroup" aria-labelledby="h1">' +
      q.options.map(function (o) {
        return '<button type="button" role="radio" aria-checked="' + (sel === o.letter) + '" class="opt' + (sel === o.letter ? ' is-on' : '') + '" data-a="pick" data-l="' + o.letter + '">' +
          '<span class="opt__icon">' + icon(o.icon, 22, 1.7) + '</span><span class="opt__text">' + esc(o.text) + '</span><span class="opt__tick" aria-hidden="true">' + icon('tick', 16, 3) + '</span></button>';
      }).join('') + '</div><p class="reaction" id="reaction" role="status" aria-live="polite"></p></section>';
  }

  /* Personalização: "Ana, agora o que…" (só se o nome já foi informado). */
  function withName(t) { return S.name ? S.name + ', ' + t.charAt(0).toLowerCase() + t.slice(1) : t; }

  function viewName() {
    return '<section class="card card--lead" aria-labelledby="h1"><span class="badge">' + icon('heart', 26) + '</span>' +
      '<h1 id="h1" class="lead-title" tabindex="-1">Como podemos te chamar? 💖</h1>' +
      '<p class="int-text">Assim deixamos o seu resultado com a sua cara.</p>' +
      '<form class="form" id="name-form" novalidate><div class="field" id="w-name"><label for="f-name">Primeiro nome</label>' +
      '<input id="f-name" name="name" autocomplete="given-name" maxlength="40" value="' + esc(S.name) + '"><p class="err" id="e-name" role="alert" hidden></p></div>' +
      '<button type="submit" class="btn btn--primary btn--xl">Continuar ' + icon('arrow', 20) + '</button>' +
      '<p class="support">Só o primeiro nome. Ele fica no seu aparelho. <a href="#privacidade" data-a="privacy">Privacidade</a></p></form></section>';
  }

  function viewInterlude(ic, title, text, extra) {
    return '<section class="card card--center" aria-labelledby="h1"><span class="badge">' + icon(ic, 26) + '</span>' +
      '<h1 id="h1" class="int-title" tabindex="-1">' + esc(title) + '</h1><p class="int-text">' + esc(text) + '</p>' +
      (extra ? '<p class="int-text int-text--extra">' + esc(extra) + '</p>' : '') +
      '<button type="button" class="btn btn--primary" data-a="next">Continuar ' + icon('arrow', 18) + '</button></section>';
  }

  function viewReady() {
    var v = C.welcomeVideo, vsl = C.vsl || {}, waUrl = whatsappUrl(S.name);
    var media = vsl.playerId
      ? '<vturb-smartplayer id="' + esc(vsl.playerId) + '" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"><div class="vturb-player-placeholder" style="position: relative; width: 100%; padding: 177.77777777777777% 0 0; z-index: 0; background-color: black;"></div></vturb-smartplayer>'
      : v.src
      ? '<video controls playsinline preload="none"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' src="' + esc(v.src) + '">' + (v.captions ? '<track kind="captions" srclang="pt-BR" label="Português" src="' + esc(v.captions) + '" default>' : '') + '</video>'
      : '<div class="video__ph">' + photo(C.photos.presentation, 'Foto de ' + C.consultantName, 'portrait--sm') + '<p><strong>Um recado da Gláucia</strong><br>Vídeo de boas-vindas em breve.</p></div>';
    return '<section class="card card--center" aria-labelledby="h1"><span class="badge">' + icon('sparkles', 26) + '</span>' +
      '<h1 id="h1" class="int-title" tabindex="-1">' + esc(withName('Seu perfil está pronto!')) + '</h1>' +
      '<p class="int-text">Agora você vai entender quais são seus pontos fortes e o que considerar antes de começar.</p>' +
      '<div class="video" aria-label="Vídeo de boas-vindas da Gláucia (opcional)">' + media + '<p class="video__note">Vídeo opcional · você pode continuar sem assistir.</p></div>' +
      (waUrl ? '<a class="btn btn--wa btn--xl" href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" data-a="wa">' + icon('wa', 20) + ' QUERO CONHECER MINHA OPORTUNIDADE 💖</a>' : '') +
      '<button type="button" class="btn ' + (waUrl ? 'btn--ghost' : 'btn--primary btn--xl') + '" data-a="finish">' + (waUrl ? 'Ver meu resultado completo' : 'VER MEU RESULTADO') + ' ' + icon('arrow', 18) + '</button></section>';
  }

  /* Script do player VTurb: carregado uma única vez, já com o elemento na página.
     O player não se remonta num elemento novo, então o mesmo elemento é reaproveitado ao voltar à tela. */
  var vslNode = null;
  function loadVsl() {
    var el = main.querySelector('vturb-smartplayer');
    if (el && vslNode) el.replaceWith(vslNode); else if (el) vslNode = el;
    var src = C.vsl && C.vsl.playerId && C.vsl.script;
    if (!src || document.querySelector('script[data-vsl]')) return;
    var s = document.createElement('script');
    s.src = src; s.async = true; s.setAttribute('data-vsl', '');
    document.head.appendChild(s);
  }

  var UFS ='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
  function viewLead() {
    var sc = computeScore(S.answers), pr = PROFILES[sc.profile], full = !!C.leadEndpoint;
    var summary = '<div class="summary" aria-label="Resumo do seu resultado"><p class="eyebrow">Seu perfil é</p><p class="summary__name">' + esc(PROFILE_NAME[sc.profile]) + '</p>' +
      '<p class="summary__text">' + esc(pr.short) + '</p><p class="summary__more">No resultado completo você vê seus dois pontos fortes, o desafio prioritário e uma recomendação prática.</p></div>';
    var f = function (id, label, input) { return '<div class="field" id="w-' + id + '"><label for="f-' + id + '">' + label + '</label>' + input + '<p class="err" id="e-' + id + '" role="alert" hidden></p></div>'; };
    var fields = f('name', 'Primeiro nome', '<input id="f-name" name="name" autocomplete="given-name" maxlength="40" value="' + esc(S.name) + '">');
    if (full) {
      fields += f('wa', 'WhatsApp com DDD', '<input id="f-wa" name="wa" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(11) 91234-5678" maxlength="16">') +
        '<div class="form__row">' + f('city', 'Cidade', '<input id="f-city" name="city" autocomplete="address-level2" maxlength="60">') +
        f('uf', 'UF', '<select id="f-uf" name="uf" autocomplete="address-level1"><option value="">UF</option>' + UFS.map(function (u) { return '<option>' + u + '</option>'; }).join('') + '</select>') + '</div>' +
        f('email', 'E-mail (opcional)', '<input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="120">') +
        '<div class="hp" aria-hidden="true"><label>Não preencha<input id="f-hp" tabindex="-1" autocomplete="off"></label></div>' +
        '<label class="check"><input id="f-consent" type="checkbox"><span>' + esc(CONSENT_TEXT) + ' Li a <a href="#privacidade" data-a="privacy">Política de Privacidade</a>.</span></label><p class="err" id="e-consent" role="alert" hidden></p>' +
        '<label class="check check--soft"><input id="f-mkt" type="checkbox"><span>' + esc(MARKETING_TEXT) + '</span></label>';
    }
    return '<section class="card card--lead" aria-labelledby="h1">' + summary +
      '<h1 id="h1" class="lead-title" tabindex="-1">Quer receber seu resultado e conversar sobre os próximos passos?</h1>' +
      '<form class="form" id="lead-form" novalidate>' + fields + '<p class="err err--box" id="e-form" role="alert" hidden></p>' +
      '<button type="submit" class="btn btn--primary btn--xl" id="lead-btn">RECEBER MEU RESULTADO COMPLETO ' + icon('arrow', 20) + '</button>' +
      '<p class="support">' + (full ? 'Seus dados só são usados para este contato. A autorização opcional de novidades é separada e não é necessária para ver o resultado.'
        : 'Só o seu primeiro nome — ele vai na mensagem para a Gláucia. Nada é enviado nem guardado em servidor.') + ' <a href="#privacidade" data-a="privacy">Privacidade</a></p></form></section>';
  }

  function viewResult() {
    var a = S.answers, sc = computeScore(a), pr = PROFILES[sc.profile], name = S.name || '';
    var st = pickStrengths(a), ch = pickChallenge(a), goal = goalFor(a);
    var q3 = Q[2].options.filter(function (o) { return o.letter === a.q3; })[0];
    var url = whatsappUrl(name);
    var time = q3 ? q3.text.replace(/\.$/, '').toLowerCase() : '';
    return '<div class="result">' +
      '<section class="result__hero" aria-labelledby="h1">' + ART.lip.replace('art--lip', 'art--lip art--result') +
      '<p class="eyebrow">' + (name ? esc(name) + ', este é o seu resultado' : 'Este é o seu resultado') + '</p>' +
      '<h1 id="h1" class="result__title" tabindex="-1">Seu perfil é: <em>' + esc(PROFILE_NAME[sc.profile]) + '</em></h1>' +
      '<p class="result__desc">' + esc(pr.description) + '</p>' +
      '<ul class="chips" aria-label="Resumo das suas respostas"><li>' + icon('flag', 14) + ' Objetivo: ' + esc(goal) + '</li>' + (time ? '<li>' + icon('clip', 14) + ' Tempo disponível: ' + esc(time) + '</li>' : '') + '</ul>' +
      (sc.interest === 'nenhum' ? '<p class="note">Você indicou que não tem interesse neste momento — tudo bem. O contato abaixo é totalmente opcional.</p>' : '') + '</section>' +
      '<section class="grid2" aria-label="Seus pontos fortes">' + st.map(function (s, i) { return '<article class="tile"><span class="tile__tag">' + icon('sparkles', 14) + ' Ponto forte ' + (i + 1) + '</span><h2>' + esc(s.t) + '</h2><p>' + esc(s.d) + '</p></article>'; }).join('') + '</section>' +
      '<section class="tile tile--wide" aria-labelledby="r-ch"><span class="tile__tag tile__tag--alt">' + icon('flag', 14) + ' Desafio prioritário</span><h2 id="r-ch">' + esc(ch[0]) + '</h2><p>' + esc(ch[1]) + '</p></section>' +
      '<section class="tile tile--wide tile--reco" aria-labelledby="r-reco"><span class="tile__tag">' + icon('badge', 14) + ' Recomendação prática</span><h2 id="r-reco">Seu próximo passo</h2><p>' + esc(pr.recommendation) + '</p></section>' +
      '<section class="tile tile--wide tile--info" aria-labelledby="r-real"><h2 id="r-real">Conheça as condições reais antes de decidir</h2><p>Antes de qualquer decisão, peça informações por escrito sobre: <strong>valor do investimento inicial</strong>, custos recorrentes, regras de pedidos, como funciona a venda e quanto tempo costuma ser necessário. Não existe renda garantida — o resultado depende das suas vendas, dos custos e da sua dedicação.</p></section>' +
      '<section class="cta" aria-labelledby="cta-t">' + photo(C.photos.result, 'Foto de ' + C.consultantName, 'portrait--sm') +
      '<h2 id="cta-t">Quer conversar com a Gláucia?</h2><p class="cta__bio"><strong>' + esc(C.consultantName) + '</strong> · ' + esc(C.role) + '<br>' + esc(C.bio) + '</p>' +
      (url ? '<a class="btn btn--wa btn--xl" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" data-a="wa">' + icon('wa', 20) + ' QUERO CONHECER MINHA OPORTUNIDADE 💖</a>'
           : '<button class="btn btn--wa btn--xl" type="button" disabled aria-disabled="true">' + icon('wa', 20) + ' WhatsApp em configuração</button>') +
      '<p class="support">A mensagem já vai pronta com o seu nome. Seu telefone e e-mail não vão no link.</p>' +
      '<a class="btn btn--ghost" href="#faq" data-a="faq">Quero entender melhor antes de conversar.</a></section>' +
      '<section class="faq" id="faq" aria-labelledby="faq-t"><h2 id="faq-t">Perguntas frequentes</h2><p class="faq__lead">Respostas diretas para você decidir com calma e com todas as informações.</p><div class="faq__list">' +
      FAQ.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></section>' +
      '<p class="again"><button type="button" class="textbtn" data-a="restart">Refazer o teste ' + icon('arrow', 14) + '</button></p></div>';
  }

  function render() {
    var step = S.step, q = Q.filter(function (x) { return x.id === step; })[0], html;
    document.body.dataset.step = step;
    if (q) html = viewQuestion(q);
    else if (step === 'hero') html = viewHero();
    else if (step === 'name') html = viewName();
    else if (step === 'intro2') { var i2 = stageIntro(2, S.answers); html = viewInterlude('compass', withName(i2[0]), i2[1]); }
    else if (step === 'intro4') { var i4 = stageIntro(4, S.answers); html = viewInterlude('target', withName(i4[0]), i4[1]); }
    else if (step === 'msg6') html = viewInterlude('heart', withName('Um instante'), AFTER_Q6, stageIntro(3, S.answers)[1]);
    else if (step === 'ready') html = viewReady();
    else if (step === 'lead') html = viewLead();
    else html = viewResult();

    top.hidden = step === 'hero' || step === 'result';
    if (!top.hidden) top.innerHTML = topbar(q);
    main.className = 'stage stage--' + dir + (step === 'result' ? ' stage--wide' : '');
    main.innerHTML = html;
    if (step === 'ready') loadVsl();
    main.style.animation = 'none'; void main.offsetWidth; main.style.animation = '';
    window.scrollTo(0, 0);
    var h = main.querySelector('[tabindex="-1"]'); if (h) h.focus({ preventScroll: true });
    if (step === 'ready' && !S.completedTracked) { S.completedTracked = true; save(); track('quiz_completed', { profile: PROFILE_NAME[computeScore(S.answers).profile] }); }
  }

  function go(step, d) { clearTimeout(timer); locked = false; dir = d || 'fwd'; S.step = step; if (step !== 'hero' && step !== 'result') S.resume = step; save(); render(); }
  function next() { go(STEPS[Math.min(STEPS.indexOf(S.step) + 1, STEPS.length - 1)]); }
  function back() {
    var i = STEPS.indexOf(S.step) - 1;
    while (i > 0 && !/^q\d+$/.test(STEPS[i])) i--;
    go(STEPS[Math.max(i, 0)], 'back');
  }
  function restart() {
    var asked = S.done || answeredCount() > 0;
    if (asked && !window.confirm('Recomeçar o teste do início? Suas respostas atuais serão apagadas deste aparelho.')) return;
    S = fresh(); save(); go('hero', 'back');
  }

  function pick(letter, btn) {
    if (locked) return; locked = true;
    var q = Q.filter(function (x) { return x.id === S.step; })[0];
    var o = q.options.filter(function (x) { return x.letter === letter; })[0];
    S.answers[q.id] = letter; save();
    if (!S.startedTracked) { S.startedTracked = true; track('quiz_started'); }
    track('question_answered', { questionId: q.id, answer: letter });
    main.querySelectorAll('.opt').forEach(function (b) { var on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); });
    var r = $('#reaction'); r.innerHTML = icon('heart', 14) + ' ' + esc(o.reaction); r.classList.add('is-on');
    var bar = top.querySelector('.progress i'); if (bar) bar.style.width = (answeredCount() / TOTAL * 100) + '%';
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer = setTimeout(next, reduce ? 350 : 900);
  }

  /* ── Nome (tela após a pergunta 1) ── */
  function submitName(ev) {
    ev.preventDefault();
    var name = $('#f-name').value.trim().replace(/\s+/g, ' ');
    setErr('name', '');
    if (!NAME_RE.test(name)) { setErr('name', 'Informe seu primeiro nome.'); $('#f-name').focus(); return; }
    S.name = name; save(); next();
  }
  /* Fim do quiz: com formulário completo vai para o cadastro; sem endpoint (só nome), vai direto ao resultado. */
  function finishQuiz() {
    if (C.leadEndpoint) return next();
    S.done = true; save();
    track('lead_captured', { profile: PROFILE_NAME[computeScore(S.answers).profile], mode: 'name_only' });
    go('result');
  }

  /* ── Lead ── */
  var NAME_RE = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' .-]{1,39}$/;
  function normWa(raw) {
    var d = String(raw || '').replace(/\D/g, '');
    if (d.indexOf('55') === 0 && d.length >= 12) d = d.slice(2);
    return /^[1-9][1-9]9\d{8}$/.test(d) ? '55' + d : null;
  }
  function maskWa(raw) {
    var d = raw.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d ? '(' + d : '';
    if (d.length <= 7) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }
  function setErr(id, msg) {
    var e = $('#e-' + id); if (!e) return;
    e.textContent = msg || ''; e.hidden = !msg;
    var w = $('#w-' + id); if (w) w.classList.toggle('has-error', !!msg);
  }
  function submitLead(ev) {
    ev.preventDefault();
    var full = !!C.leadEndpoint, ok = true, first = null;
    var bad = function (id, msg) { setErr(id, msg); if (!first) first = id; ok = false; };
    ['name', 'wa', 'city', 'uf', 'email', 'consent', 'form'].forEach(function (i) { setErr(i, ''); });
    var name = $('#f-name').value.trim().replace(/\s+/g, ' ');
    if (!NAME_RE.test(name)) bad('name', 'Informe seu primeiro nome.');
    var payload;
    if (full) {
      var wa = normWa($('#f-wa').value), city = $('#f-city').value.trim(), uf = $('#f-uf').value, email = $('#f-email').value.trim().toLowerCase();
      if (!wa) bad('wa', 'Informe um WhatsApp válido com DDD. Ex.: (11) 91234-5678');
      if (city.length < 2) bad('city', 'Informe sua cidade.');
      if (UFS.indexOf(uf) < 0) bad('uf', 'Escolha o estado.');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad('email', 'Esse e-mail não parece válido.');
      if (!$('#f-consent').checked) bad('consent', 'Para receber contato, é preciso autorizar.');
      payload = { firstName: name, whatsapp: wa, city: city, state: uf, email: email || null, consentContact: true, consentText: CONSENT_TEXT, consentMarketing: $('#f-mkt').checked, consentMarketingText: MARKETING_TEXT };
    }
    if (!ok) { var f = $('#f-' + (first === 'uf' ? 'uf' : first === 'consent' ? 'consent' : first)); if (f) f.focus(); return; }

    var finish = function () {
      S.name = name; S.done = true; save();
      track('lead_captured', { profile: PROFILE_NAME[computeScore(S.answers).profile], mode: full ? 'form' : 'name_only' });
      go('result');
    };
    if (!full) return finish();
    if ($('#f-hp').value) return finish(); // honeypot: bot "passa" sem enviar nada
    var btn = $('#lead-btn'); btn.disabled = true; btn.firstChild.nodeValue = 'Enviando… ';
    var sc = computeScore(S.answers);
    payload.profile = PROFILE_NAME[sc.profile]; payload.interestLevel = sc.interest; payload.goal = goalFor(S.answers);
    payload.answers = S.answers; payload.utm = origin; payload.sessionId = S.sid; payload.quizVersion = VERSION; payload.submittedAt = new Date().toISOString();
    fetch(C.leadEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); finish(); })
      .catch(function () { btn.disabled = false; btn.firstChild.nodeValue = 'RECEBER MEU RESULTADO COMPLETO '; setErr('form', 'Não conseguimos enviar agora. Confira sua conexão e tente novamente.'); });
  }

  /* ── Privacidade ── */
  function openPrivacy() {
    var d = $('#privacy'), em = C.privacyEmail;
    $('#privacy-body').innerHTML =
      '<p>Esta política explica como seus dados são tratados neste quiz, conforme a LGPD (Lei 13.709/2018).</p>' +
      '<h3>Responsável</h3><p><strong>' + esc(C.consultantName) + ', ' + esc(C.role) + '</strong>. Atuo como consultora independente; este quiz não é operado pela Mary Kay.' + (em ? ' Contato: <a href="mailto:' + esc(em) + '">' + esc(em) + '</a>.' : ' O contato é informado na conversa pelo WhatsApp.') + '</p>' +
      '<h3>O que é tratado e para quê</h3><ul><li>Suas respostas ficam <strong>apenas no seu aparelho</strong> (para retomar o quiz e montar o resultado).</li>' +
      (C.leadEndpoint ? '<li>Se você preencher o formulário: nome, WhatsApp, cidade/UF e e-mail (opcional), usados para entrar em contato sobre o resultado — base legal: seu consentimento (caixa de autorização). Novidades só com a caixa opcional, separada.</li>' : '<li>O primeiro nome informado fica só no seu aparelho e vai na mensagem de WhatsApp que você decidir enviar. Nada é enviado a servidor por este quiz.</li>') +
      (C.vsl && C.vsl.playerId ? '<li>O vídeo é exibido por um player de terceiros (VTurb/ConverteAI), que pode receber dados técnicos de acesso, como endereço IP e informações do navegador, além de dados de reprodução. Seu nome e suas respostas não são enviados a ele pelo quiz.</li>' : '') +
      (PIXEL_ID ? '<li><strong>Somente se você aceitar os cookies:</strong> usamos o Pixel da Meta (Facebook e Instagram) para medir e melhorar anúncios. A Meta recebe dados como endereço IP, informações do navegador, endereço da página, identificadores de cookies e os eventos de visita, início do quiz, conclusão do quiz e clique no WhatsApp. O quiz não envia à Meta seu nome, suas respostas nem seu perfil. A Meta pode associar esses dados à sua conta e tratá-los fora do Brasil, conforme a <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">política de privacidade dela</a>. Base legal: seu consentimento, que você pode mudar em “Preferências de cookies”, no rodapé. A escolha fica salva no seu aparelho.</li>' : '') + '</ul>' +
      '<h3>Compartilhamento</h3><p>Não vendemos dados. Ao clicar no botão do WhatsApp você conversa com a Gláucia nesse aplicativo, sujeito aos termos dele. O telefone e o e-mail não vão no link.</p>' +
      '<h3>Guarda</h3><p>' + (C.leadEndpoint ? 'Dados do formulário: até ' + C.retentionMonths + ' meses ou até você pedir a exclusão. ' : '') + 'Os dados do aparelho ficam até 14 dias ou até você tocar em “Recomeçar”.</p>' +
      '<h3>Seus direitos</h3><p>Você pode pedir confirmação, acesso, correção, eliminação, portabilidade e revogar o consentimento a qualquer momento. Para isso, ' + (em ? 'escreva para <a href="mailto:' + esc(em) + '">' + esc(em) + '</a>' : 'envie mensagem à Gláucia pelo WhatsApp') + ' informando o nome e o WhatsApp usados. Você também pode reclamar à ANPD.</p>';
    if (d.open) return; if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }

  /* ── Eventos de clique (delegação) ── */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-a]'); if (!t) return;
    var a = t.dataset.a;
    if (a === 'pick') pick(t.dataset.l, t);
    else if (a === 'start') { if (!S.startedTracked) { S.startedTracked = true; save(); track('quiz_started'); } go('q1'); }
    else if (a === 'resume') go(S.resume && STEPS.indexOf(S.resume) > 0 ? S.resume : (complete() ? 'ready' : 'q' + (answeredCount() + 1)));
    else if (a === 'next') next();
    else if (a === 'finish') finishQuiz();
    else if (a === 'back') back();
    else if (a === 'restart') restart();
    else if (a === 'result') go('result');
    else if (a === 'privacy') { e.preventDefault(); openPrivacy(); }
    else if (a === 'consent-yes') setConsent('yes');
    else if (a === 'consent-no') setConsent('no');
    else if (a === 'cookies') { e.preventDefault(); showConsent(true); }
    else if (a === 'faq') { e.preventDefault(); var f = $('#faq'); if (f) { f.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); var s = f.querySelector('summary'); if (s) s.focus({ preventScroll: true }); } }
    else if (a === 'wa') track('whatsapp_click', { profile: PROFILE_NAME[computeScore(S.answers).profile] });
  });
  document.addEventListener('submit', function (e) { if (e.target.id === 'lead-form') submitLead(e); else if (e.target.id === 'name-form') submitName(e); });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'f-wa') e.target.value = maskWa(e.target.value);
    var m = /^f-(\w+)$/.exec(e.target.id || ''); if (m) setErr(m[1] === 'mkt' ? 'form' : m[1], '');
  });
  $('#privacy-close').addEventListener('click', function () { $('#privacy').close(); });

  /* Início: a tela inicial sempre abre (com "Continuar de onde parei" se houver progresso).
     O resultado completo só reabre se o cadastro foi concluído e o quiz está completo. */
  if (S.step === 'result' && !(S.done && complete())) S.step = 'hero';
  else if (S.step !== 'result') S.step = 'hero';
  initConsent();
  render();
})();
