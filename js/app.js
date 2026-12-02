/* ===================================================
   app.js — Filtros, AJAX, mapa e clima

   Fluxo: o usuário clica num filtro → fetch (AJAX) para
   api/restaurantes.php → o PHP consulta o MySQL, conta as
   categorias que batem e ordena → a lista e o mapa são
   atualizados sem recarregar a página.
=================================================== */

const API = 'api/';

let categorias = [];             // [{ id, nome }] vindas do banco
let filtrosAtivos = new Set();   // ids das categorias selecionadas
let modoOffline = false;         // true quando o PHP não responde
let requisicaoAtual = 0;         // evita que uma resposta antiga sobrescreva a nova

document.addEventListener('DOMContentLoaded', async () => {
  await carregarCategorias();
  construirFiltros();
  buscarRestaurantes();
  carregarClima();
});

/* ---------- utilidades ---------- */

function esc(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

async function getJson(caminho) {
  const resposta = await fetch(API + caminho, { headers: { Accept: 'application/json' } });
  if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
  return resposta.json();
}

function entrarModoOffline() {
  if (modoOffline) return;
  modoOffline = true;
  const aviso = document.getElementById('aviso-offline');
  // Fora do ambiente local (ex.: hospedagem estática), o aviso explica a demonstração.
  // Em localhost, 127.0.0.1 ou arquivo aberto direto, mantém o texto do index.html.
  const local = ['', 'localhost', '127.0.0.1'].includes(location.hostname);
  if (!local) {
    aviso.textContent = 'Versão de demonstração com dados locais. A versão completa, com PHP e MySQL, roda localmente pelo XAMPP.';
  }
  aviso.style.display = 'block';
}

/* ---------- categorias ---------- */

async function carregarCategorias() {
  try {
    categorias = await getJson('categorias.php');
  } catch (e) {
    entrarModoOffline();
    categorias = DB_LOCAL.categorias
      .map((nome, i) => ({ id: i + 1, nome }))
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }
}

function construirFiltros() {
  const container = document.getElementById('filtros-container');
  container.innerHTML = '';

  categorias.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filtro-btn';
    btn.textContent = cat.nome;
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => toggleFiltro(cat.id, btn));
    container.appendChild(btn);
  });
}

function toggleFiltro(id, btn) {
  if (filtrosAtivos.has(id)) {
    filtrosAtivos.delete(id);
    btn.classList.remove('ativo');
    btn.setAttribute('aria-pressed', 'false');
  } else {
    filtrosAtivos.add(id);
    btn.classList.add('ativo');
    btn.setAttribute('aria-pressed', 'true');
  }
  document.getElementById('btn-limpar').style.display = filtrosAtivos.size > 0 ? 'inline-block' : 'none';
  buscarRestaurantes();
}

function limparFiltros() {
  filtrosAtivos.clear();
  document.querySelectorAll('.filtro-btn').forEach(b => {
    b.classList.remove('ativo');
    b.setAttribute('aria-pressed', 'false');
  });
  document.getElementById('btn-limpar').style.display = 'none';
  buscarRestaurantes();
}

/* ---------- busca (AJAX) ---------- */

async function buscarRestaurantes() {
  const minhaRequisicao = ++requisicaoAtual;
  const ids = [...filtrosAtivos];
  let resultados;

  if (!modoOffline) {
    try {
      resultados = await getJson('restaurantes.php' + (ids.length ? '?categorias=' + ids.join(',') : ''));
    } catch (e) {
      entrarModoOffline();
    }
  }
  if (modoOffline) resultados = buscarLocal(ids);

  if (minhaRequisicao !== requisicaoAtual) return; // chegou uma resposta mais nova
  renderizarRestaurantes(resultados, ids.length);
  atualizarMapa(resultados);
}

/* Mesma lógica da consulta SQL, usada só no modo offline */
function buscarLocal(ids) {
  const nomes = ids.map(id => categorias.find(c => c.id === id)?.nome).filter(Boolean);
  const todos = DB_LOCAL.restaurantes.map(r => ({ ...r, topicos: [...r.topicos].sort((a, b) => a.localeCompare(b, 'pt-BR')) }));
  if (nomes.length === 0) {
    return todos.map(r => ({ ...r, score: null })).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }
  return todos
    .map(r => ({ ...r, score: nomes.filter(n => r.topicos.includes(n)).length }))
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score || a.nome.localeCompare(b.nome, 'pt-BR'));
}

/* ---------- lista ---------- */

function renderizarRestaurantes(resultados, totalFiltros) {
  const lista = document.getElementById('lista-restaurantes');
  const emptyState = document.getElementById('empty-state');
  const countEl = document.getElementById('result-count');
  const nomesAtivos = [...filtrosAtivos].map(id => categorias.find(c => c.id === id)?.nome);

  lista.innerHTML = '';

  if (resultados.length === 0) {
    emptyState.style.display = 'block';
    countEl.textContent = '0 restaurantes encontrados';
    return;
  }

  emptyState.style.display = 'none';
  countEl.textContent = resultados.length === 1
    ? '1 restaurante encontrado'
    : `${resultados.length} restaurantes encontrados`;

  resultados.forEach(r => {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-lg-4';

    const matchCompleto = r.score !== null && r.score === totalFiltros;
    const matchParcial = r.score !== null && r.score > 0 && !matchCompleto;

    col.innerHTML = `
      <div class="card-restaurante${matchCompleto ? ' match-alto' : ''}">

        ${matchCompleto && totalFiltros > 0
          ? `<span class="badge-match">✓ Match completo</span>`
          : matchParcial && totalFiltros > 1
          ? `<span class="badge-match" style="background:#b05c2a">${r.score} de ${totalFiltros}</span>`
          : ''}

        ${r.preco ? `<span class="preco-indicador preco-${r.preco}">${'R$'.repeat(r.preco)}</span>` : ''}

        <span class="card-emoji">${esc(r.emoji)}</span>
        <h2 class="card-nome">${esc(r.nome)}</h2>
        <p class="card-descricao">${esc(r.descricao)}</p>

        <div class="card-topicos">
          ${r.topicos.map(t =>
            `<span class="topico-tag${nomesAtivos.includes(t) ? ' match' : ''}">${esc(t)}</span>`
          ).join('')}
        </div>

        <div class="card-info">
          <div class="card-info-linha">
            <span class="icone">📍</span>
            <span>${esc(r.endereco)}</span>
          </div>
          ${r.horario ? `<div class="card-info-linha"><span class="icone">🕐</span><span>${esc(r.horario)}</span></div>` : ''}
          ${r.telefone ? `<div class="card-info-linha"><span class="icone">📞</span><span>${esc(r.telefone)}</span></div>` : ''}
        </div>

        <button class="btn-mapa" data-id="${r.id}">Ver no mapa</button>
      </div>
    `;

    col.querySelector('.btn-mapa').addEventListener('click', () => focarNoMapa(r));
    lista.appendChild(col);
  });
}

/* ---------- mapa (Google Maps) ---------- */

let mapaConfig = null;     // { chave, centro }
let mapa = null;           // google.maps.Map (modo com chave)
let geocoder = null;
let marcadores = [];
const coordenadasCache = {};

const CORES_CATEGORIA = {
  'comida brasileira': '#2e7d32', 'comida mineira': '#558b2f', 'comida italiana': '#c62828',
  'comida portuguesa': '#1565c0', 'comida japonesa': '#ad1457', 'pizzaria': '#ef6c00',
  'hamburgueria': '#6d4c41', 'churrasco': '#4e342e', 'frutos do mar': '#00838f',
  'doces': '#d81b60', 'sorvete': '#ec407a', 'cafeteria': '#795548',
  'vinícola': '#8b3a3a', 'bar e petiscos': '#5e35b1'
};

async function iniciarMapa() {
  if (mapaConfig) return;
  try {
    mapaConfig = await getJson('mapa.php');
  } catch (e) {
    mapaConfig = { chave: '', centro: { lat: -23.5226, lng: -47.1356 } };
  }

  if (!mapaConfig.chave) return; // sem chave: usa o mapa incorporado

  await new Promise((ok, falha) => {
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(mapaConfig.chave)}&language=pt-BR`;
    s.onload = ok;
    s.onerror = falha;
    document.head.appendChild(s);
  }).then(() => {
    mapa = new google.maps.Map(document.getElementById('mapa'), { center: mapaConfig.centro, zoom: 12 });
    geocoder = new google.maps.Geocoder();
  }).catch(() => { mapaConfig.chave = ''; });
}

async function coordenadas(r) {
  if (coordenadasCache[r.id]) return coordenadasCache[r.id];
  const { results } = await geocoder.geocode({ address: r.endereco + ', SP, Brasil' });
  if (!results.length) return null;
  coordenadasCache[r.id] = results[0].geometry.location;
  return coordenadasCache[r.id];
}

async function atualizarMapa(resultados) {
  await iniciarMapa();
  const legenda = document.getElementById('mapa-legenda');

  if (!mapa) {
    // Modo sem chave: mostra o primeiro restaurante da lista no mapa incorporado
    if (resultados[0]) focarNoMapa(resultados[0], false);
    legenda.textContent = 'Clique em "Ver no mapa" em um restaurante para vê-lo aqui.';
    return;
  }

  marcadores.forEach(m => m.setMap(null));
  marcadores = [];
  const limites = new google.maps.LatLngBounds();
  const info = new google.maps.InfoWindow();

  for (const r of resultados) {
    try {
      const pos = await coordenadas(r);
      if (!pos) continue;
      const cor = CORES_CATEGORIA[r.topicos[0]] || '#8b3a3a';
      const m = new google.maps.Marker({
        map: mapa, position: pos, title: r.nome,
        icon: { path: google.maps.SymbolPath.CIRCLE, scale: 9, fillColor: cor, fillOpacity: 1, strokeColor: '#fff', strokeWeight: 2 }
      });
      m.addListener('click', () => {
        info.setContent(`<strong>${esc(r.nome)}</strong><br>${esc(r.endereco)}`);
        info.open(mapa, m);
      });
      m.restauranteId = r.id;
      marcadores.push(m);
      limites.extend(pos);
    } catch (e) { /* endereço não encontrado: segue para o próximo */ }
  }

  if (marcadores.length) mapa.fitBounds(limites);
  legenda.textContent = 'A cor de cada marcador indica a categoria principal do restaurante.';
}

function focarNoMapa(r, rolar = true) {
  const el = document.getElementById('mapa');

  if (mapa) {
    const m = marcadores.find(x => x.restauranteId === r.id);
    if (m) { mapa.panTo(m.getPosition()); mapa.setZoom(15); google.maps.event.trigger(m, 'click'); }
  } else {
    const q = encodeURIComponent(r.nome + ', ' + r.endereco);
    el.innerHTML = `<iframe title="Mapa: ${esc(r.nome)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
      src="https://maps.google.com/maps?q=${q}&z=15&output=embed"></iframe>`;
  }
  if (rolar) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ---------- clima (OpenWeatherMap via api/clima.php) ---------- */

async function carregarClima() {
  if (modoOffline) return;
  try {
    const c = await getJson('clima.php');
    const el = document.getElementById('clima');
    el.innerHTML = `
      ${c.icone ? `<img src="https://openweathermap.org/img/wn/${esc(c.icone)}.png" alt="" width="40" height="40">` : ''}
      <span><strong>${esc(c.temperatura)}°C</strong> em São Roque<br><small>${esc(c.descricao)}</small></span>`;
    el.style.display = 'flex';
  } catch (e) { /* sem chave ou sem internet: o clima simplesmente não aparece */ }
}
