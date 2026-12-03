# Quiz "Descubra seu perfil de empreendedora" — Gláucia Almeida Abreu

Página estática (HTML + CSS + JS puro). Sem servidor, sem banco, sem build.

**Abrir/testar:** `python -m http.server 3000` dentro desta pasta → http://localhost:3000
**Publicar:** subir a pasta inteira em qualquer hospedagem estática (Vercel, Netlify, Hostinger…).
**Cache:** a hospedagem manda o navegador guardar `.js`, `.css` e imagens por 7 dias. Ao alterar qualquer `.js` ou o `style.css`, aumente o número em `?v=` no `index.html`. Ao trocar uma foto, use um nome de arquivo novo.

## Arquivos
- `config.js` — **único arquivo para editar**: WhatsApp, fotos, vídeo, bio, atraso dos botões (vsl.buttonDelaySeconds), custos, e-mail de privacidade, endpoint de leads.
- `data.js` — 12 perguntas, alternativas e pesos.
- `app.js` — pontuação, perfis, textos do resultado, FAQ, telas.
- `style.css`, `icons.js`, `index.html`.

## Pendente (preencher em `config.js`)
- `whatsappNumber` (sem ele o botão aparece desativado) · `photos` · `welcomeVideo` (+ legenda .vtt, na pasta `media/`)
- `entryCost` (só com valor confirmado) · `privacyEmail` · `retentionMonths` · revisar `bio`
- `leadEndpoint` (opcional): vazio = só pergunta o primeiro nome e nada sai do aparelho. Com um endpoint (Formspree, Google Apps Script, webhook Make/Zapier), aparece o formulário completo com consentimento e os dados vão por POST JSON.
- Eventos (`mk_quiz_started`, `mk_question_answered`, `mk_quiz_completed`, `mk_lead_captured`, `mk_whatsapp_click`) vão para o `dataLayer` (GTM/GA4); sem GTM instalado, não vão a lugar nenhum.
- Pixel da Meta: `metaPixelId` em `config.js`. Só carrega após o aceite no aviso de cookies. Envia `PageView`, `QuizStart`, `QuizComplete` (personalizados) e `Contact` (clique no WhatsApp), sem nome, respostas ou perfil. A coleta automática (`autoConfig`) fica desligada. Não ative a correspondência avançada automática no Gerenciador de Eventos.
