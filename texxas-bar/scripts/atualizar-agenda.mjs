// Atualiza a agenda do portal pela API oficial da Sympla, com a chave da própria casa.
// Não raspa páginas: a Sympla protege o site contra robôs, e o caminho certo é a API do produtor.
//
// 1. A casa gera o token em Sympla > Minha conta > Integrações (API) e passa para você.
// 2. Rode:  SYMPLA_TOKEN=xxxx node scripts/atualizar-agenda.mjs
// 3. Sai js/agenda-sympla.js (window.TX_SYMPLA). Inclua <script src="js/agenda-sympla.js"></script>
//    antes do app.js: o app junta com js/dados.js pelo id do evento.
//      - evento que já está em dados.js: atualiza nome, datas e flyer;
//      - evento novo: entra sozinho, com atração e line-up tirados do título.
// Os lotes (preço e status) seguem em dados.js. Confira em https://developers.sympla.com.br
// se a sua versão da API expõe os ingressos do evento e, se expuser, preencha `lotes` aqui.
// Para rodar sozinho todo dia, agende num GitHub Action ou no Agendador de Tarefas.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = process.env.SYMPLA_TOKEN;
if (!TOKEN) { console.error('Defina SYMPLA_TOKEN com o token da conta da casa na Sympla.'); process.exit(1); }

const hoje = new Date().toISOString().slice(0, 10);
const url = `https://api.sympla.com.br/public/v4/events?from=${hoje}&published=true&page_size=100&field_sort=start_date&sort=ASC`;
const r = await fetch(url, { headers: { s_token: TOKEN } });
if (!r.ok) { console.error('A Sympla respondeu', r.status, await r.text()); process.exit(1); }
const { data = [] } = await r.json();

const eventos = data.map(e => ({
  id: String(e.id),
  titulo: e.name,
  inicio: String(e.start_date).slice(0, 16).replace(' ', 'T'),
  fim: String(e.end_date).slice(0, 16).replace(' ', 'T'),
  imagem: e.image,
  url: e.url,
  couvert: /couvert/i.test(e.detail || '') || undefined,
}));

const saida = `// Gerado por scripts/atualizar-agenda.mjs em ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}. Não editar à mão.\n` +
  `window.TX_SYMPLA = ${JSON.stringify({ atualizado: new Date().toISOString(), eventos }, null, 1)};\n`;
fs.writeFileSync(path.join(RAIZ, 'js', 'agenda-sympla.js'), saida);
console.log('ok: js/agenda-sympla.js com', eventos.length, 'eventos');
