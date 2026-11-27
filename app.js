"use strict";

const icons = {
  library: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M12 9h5m-5 5h5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 6-2 6-2 8h16c0-2-2-2-2-8m-8 11a2 2 0 0 0 4 0"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6"/>',
  label: '<path d="M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 12a21 21 0 0 0 18 0m-9 1v2"/>',
  arrowUp: '<path d="M7 17 17 7M7 7h10v10"/>',
  arrowRight: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/>',
  filter: '<path d="M4 6h16M4 12h16M4 18h16"/><path d="M8 4v4m8 2v4m-6 2v4" stroke-width="3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.7"/><path d="M5.6 12a6.4 6.4 0 0 1 6.4-6.4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.7 2.7L16 9.5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  help: '<path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Zm7 14v6m3-3h-6"/>',
  reclaim: '<path d="M5 20V4m0 1h13l-2.4 4 2.4 4H5m0 7h5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20v-1.5A4.5 4.5 0 0 1 9 14h6a4.5 4.5 0 0 1 4.5 4.5V20"/>',
  send: '<path d="m21 3-6 18-4-8-8-4 18-6Zm0 0-10 10"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  spark: '<path d="M12 0c1.3 8.1 3.9 10.7 12 12-8.1 1.3-10.7 3.9-12 12C10.7 15.9 8.1 13.3 0 12 8.1 10.7 10.7 8.1 12 0Z" fill="currentColor" stroke="#191816" stroke-width="1.2"/>'
};

function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
}

const people = {
  luna: { id: "luna", display: "Luna Nox", name: "Luna Martins", email: "luna@registro.example", association: "UBC", ipi: "DEMO-001", tone: 0 },
  davi: { id: "davi", display: "Davi Brasa", name: "Davi Batista", email: "davi@registro.example", association: "Abramus", ipi: "DEMO-002", tone: 1 },
  maia: { id: "maia", display: "Maia Flux", name: "Maia Carvalho", email: "maia@registro.example", association: "UBC", ipi: "DEMO-003", tone: 4 },
  bela: { id: "bela", display: "Bela Valli", name: "Isabela Vale", email: "bela@registro.example", association: "Abramus", ipi: "DEMO-004", tone: 3 },
  nilo: { id: "nilo", display: "Nilo Beats", name: "Nilo Oliveira", email: "nilo@registro.example", association: "UBC", ipi: "DEMO-005", tone: 2 },
  iris: { id: "iris", display: "Íris Rima", name: "Íris Almeida", email: "iris@registro.example", association: "Abramus", ipi: "DEMO-006", tone: 5 }
};
const roles = [
  "Compositor(a)", "Letrista", "Intérprete", "Produtor(a) musical",
  "Produtor(a) fonográfico(a)", "Arranjador(a)", "Músico(a)", "Editora", "Outro"
];
const statusNames = {
  all: "Todos os status", complete: "Concluído", pending: "Aguardando aceite",
  draft: "Rascunho", declined: "Recusado", accepted: "Aceito", claim: "Solicitado"
};
const tones = ["#c9b6ff", "#ffc0d5", "#ffe97d", "#daf393", "#ffc599", "#c6d5ff"];
const storageKey = "registro-rapido.v1";
const demoAccount = {
  id: "demo", name: people.luna.name, display: people.luna.display, email: people.luna.email,
  association: people.luna.association, ipi: people.luna.ipi, label: "Selo Vértice", mode: "artist"
};
const templates = [
  { person: "luna", title: "Sem Sinal", type: "Fonograma", credits: [["luna", "Intérprete", 7500], ["nilo", "Produtor(a) musical", 2500]] },
  { person: "luna", title: "Noite em Loop", type: "Obra musical", credits: [["luna", "Compositor(a)", 6000], ["bela", "Letrista", 4000]] },
  { person: "davi", title: "Pulso da Rua", type: "Fonograma", credits: [["davi", "Intérprete", 7000], ["bela", "Produtor(a) musical", 3000]] },
  { person: "maia", title: "Modo Avião", type: "Obra musical", credits: [["maia", "Compositor(a)", 5000], ["iris", "Letrista", 5000]] },
  { person: "bela", title: "Fora de Hora", type: "Fonograma", credits: [["bela", "Intérprete", 5000], ["nilo", "Produtor(a) musical", 5000]] },
  { person: "nilo", title: "Vira Fita", type: "Fonograma", credits: [["nilo", "Produtor(a) fonográfico(a)", 10000]] },
  { person: "iris", title: "Cidade de Neon", type: "Obra musical", credits: [["iris", "Compositor(a)", 8000], ["luna", "Letrista", 2000]] }
];

const $ = (selector, context = document) => context.querySelector(selector);
const modal = $("#modal");
const main = $("#principal");

function escapeHTML(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, character => entities[character]);
}

function normalize(value) {
  return String(value ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

function id() {
  return globalThis.crypto?.randomUUID?.() || `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function makeCredit(person, role, share) {
  return { id: id(), person: { ...person }, role, share };
}

function timeAgo(days, minutes = 0) {
  return new Date(Date.now() - days * 86400000 - minutes * 60000).toISOString();
}

function seedData() {
  const data = { activeId: demoAccount.id, accounts: [{ ...demoAccount }], records: [], invitations: [], claims: [] };
  function sample(title, who, type, art, time, credits, decisions, options = {}) {
    const { mode = "artist", ownerId = "demo", sender = "Luna Nox" } = options;
    const record = {
      id: id(), ownerId, mode, title, type, artist: { ...people[who] }, art,
      createdAt: time, updatedAt: time, release: "", code: "", notes: "",
      phase: decisions ? "sent" : "draft",
      credits: credits.map(([person, role, share]) => makeCredit(people[person], role, share))
    };
    data.records.push(record);
    if (!decisions) return;
    record.credits.forEach((credit, index) => {
      const decision = decisions[index];
      data.invitations.push({
        id: id(), recordId: record.id, ownerId, sender, recipient: { ...credit.person }, creditIds: [credit.id],
        decision, createdAt: time, readAt: decision === "pending" ? null : time,
        decidedAt: decision === "pending" ? null : time
      });
    });
  }

  sample("Sem Sinal", "luna", "Fonograma", 0, timeAgo(0, 40), templates[0].credits, ["accepted", "accepted"]);
  sample("Noite em Loop", "luna", "Obra musical", 1, timeAgo(1), templates[1].credits, ["accepted", "pending"]);
  sample("Frequência Baixa", "luna", "Fonograma", 2, timeAgo(2), [["luna", "Intérprete", 10000]], null);
  sample("Linha de Frente", "luna", "Obra musical", 3, timeAgo(4), [["luna", "Compositor(a)", 10000]], ["accepted"]);
  sample("Entre Prédios", "luna", "Fonograma", 4, timeAgo(6), [["luna", "Intérprete", 8000], ["davi", "Produtor(a) musical", 2000]], ["accepted", "pending"]);
  sample("Amanhã é Longe", "luna", "Obra musical", 5, timeAgo(8), [["luna", "Compositor(a)", 10000]], ["accepted"]);
  sample("Pulso da Rua", "davi", "Fonograma", 4, timeAgo(1, 60), templates[2].credits, ["accepted", "pending"], { mode: "label", sender: "Selo Vértice" });
  sample("Modo Avião", "maia", "Obra musical", 5, timeAgo(3), templates[3].credits, ["accepted", "accepted"], { mode: "label", sender: "Selo Vértice" });
  sample("Mapa Solar", "maia", "Fonograma", 3, timeAgo(7), [["maia", "Intérprete", 10000]], null, { mode: "label" });
  sample("Cidade de Neon", "iris", "Obra musical", 5, timeAgo(0, 22), templates[6].credits, ["accepted", "pending"], { ownerId: "demo-inbox", sender: "Íris Rima" });
  sample("Sinal de Fumaça", "davi", "Fonograma", 4, timeAgo(1, 4), [["davi", "Intérprete", 7000], ["luna", "Intérprete", 3000]], ["accepted", "pending"], { ownerId: "demo-inbox", sender: "Davi Brasa" });
  return data;
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.accounts.some(account => account.id === saved.activeId) &&
        Array.isArray(saved.records) && Array.isArray(saved.invitations) && Array.isArray(saved.claims)) {
      return saved;
    }
  } catch {
    // A blocked or reset browser store can still run the prototype in memory.
  }
  return seedData();
}

let state = loadState();
let storageAvailable = true;
let currentTab = "records";
let inviteTab = "received";
let filters = { query: "", status: "all", artist: "" };
let wizard = null;
let openInvite = null;
let modalTrigger = null;
let helpState = { faq: "", question: "" };
let toastTimer;

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageAvailable = false;
  }
}

function account() {
  return state.accounts.find(item => item.id === state.activeId);
}

function asPerson(profile) {
  if (profile.id === "demo") return { ...people.luna };
  return { id: profile.id, display: profile.display, name: profile.name, email: profile.email,
    association: profile.association, ipi: profile.ipi, tone: 0 };
}

function directory() {
  return [...Object.values(people), ...state.accounts.filter(profile => profile.id !== "demo").map(asPerson)];
}

function personKey(person) {
  return person?.email ? normalize(person.email) : person?.id || "";
}

function currentRecords() {
  const profile = account();
  const artistKey = personKey(asPerson(profile));
  return state.records.filter(record => record.ownerId === profile.id &&
    (profile.mode === "label" || record.mode === "artist" || personKey(record.artist) === artistKey));
}

function recordById(recordId) {
  return state.records.find(item => item.id === recordId);
}

function recordInvitations(recordId) {
  return state.invitations.filter(invite => invite.recordId === recordId);
}

function recordStatus(record) {
  if (record.phase === "draft") return "draft";
  const invites = recordInvitations(record.id);
  if (invites.some(invite => invite.decision === "declined")) return "declined";
  return invites.length && invites.every(invite => invite.decision === "accepted") ? "complete" : "pending";
}

function receives(invite, profile = account()) {
  return personKey(invite.recipient) === personKey(asPerson(profile));
}

function inbox() {
  return state.invitations.filter(invite => receives(invite));
}

function initials(name) {
  return String(name).trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
}

function avatar(person) {
  return `<span class="mini-avatar" style="--tone:${tones[person.tone ?? 0]}" aria-hidden="true">${escapeHTML(initials(person.display))}</span>`;
}

function artwork(number) {
  return `<span class="artwork art-${Number(number) || 0}" aria-hidden="true"></span>`;
}

function statusPill(status, label = statusNames[status]) {
  return `<span class="status-pill status-${status}"><i aria-hidden="true"></i>${escapeHTML(label)}</span>`;
}

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "America/Sao_Paulo"
});

function formattedDate(value) {
  if (!value) return "";
  const date = new Date(value.length === 10 ? value + "T12:00:00Z" : value);
  return dateFormat.format(date).replaceAll(" de ", " ").replaceAll(".", "");
}

function percent(share) {
  return (share / 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + "%";
}

function percentInput(share) {
  return share !== null ? percent(share).slice(0, -1) : "";
}

function shareFromInput(value) {
  const trimmed = value.trim();
  if (!/^\d{1,3}([,.]\d{1,2})?$/.test(trimmed)) return null;
  const [whole, fractional = ""] = trimmed.split(/[,.]/);
  const share = Number(whole) * 100 + Number(fractional.padEnd(2, "0"));
  return share <= 10000 ? share : null;
}

function totalShare(credits) {
  return credits.reduce((total, credit) => total + (credit.share ?? 0), 0);
}

function button(label, action, { name = "", style = "", attributes = "" } = {}) {
  return `<button type="button" class="btn ${style}" data-action="${action}" ${attributes}>${name ? icon(name, 15) : ""}${label}</button>`;
}

function renderChrome() {
  const profile = account();
  const isDemo = profile.id === "demo";
  const received = inbox();
  const pending = received.filter(invite => invite.decision === "pending").length;
  const unread = received.filter(invite => !invite.readAt).length;
  $("#workspace").innerHTML = isDemo
    ? '<span class="demo-pill"><i aria-hidden="true"></i>Modo demonstração</span><button type="button" class="create-link" data-action="signup">Criar conta</button>'
    : `<span class="workspace-label">${escapeHTML(profile.mode === "label" ? profile.label || profile.display : profile.display)}</span><span class="demo-pill">Perfil local</span>`;
  $("#mode-switch").innerHTML = [
    ["artist", "Artista", "mic"], ["label", "Gravadora", "label"]
  ].map(([mode, label, glyph]) => `<button type="button" class="mode-button" data-action="mode" data-mode="${mode}" aria-pressed="${profile.mode === mode}">${icon(glyph, 15)}${label}</button>`).join("");
  $("#notifications-button").innerHTML = icon("bell", 20) + (unread ? '<span class="notification-dot" aria-hidden="true"></span>' : "");
  $("#notifications-button").setAttribute("aria-label", unread ? `Notificações, ${unread} não lidas` : "Notificações");
  $("#account-button").textContent = initials(profile.display);
  $("#side-nav").innerHTML = [
    ["records", "Meus registros", "library"], ["invites", "Convites", "mail"]
  ].map(([tab, text, glyph]) => `
    <button type="button" class="nav-button" data-action="nav" data-tab="${tab}" ${currentTab === tab ? 'aria-current="page"' : ""}>
      ${icon(glyph, 20)}${text}${tab === "invites" && pending ? `<span class="nav-count" aria-label="${pending} pendentes">${pending}</span>` : ""}
    </button>`).join("");
  $("#help-card").innerHTML = `<span class="help-icon">${icon("help", 17)}</span><span><strong>Assistente</strong><small>Dúvidas sobre registros</small></span>${icon("arrowUp", 13)}`;
  $("#storage-note").innerHTML = storageAvailable
    ? '<i aria-hidden="true"></i>Dados neste navegador'
    : '<span>Armazenamento indisponível</span>';
  $("#reclaim-button").innerHTML = `${icon("reclaim", 19)} Reclaim`;
}

function hero() {
  const bars = [
    [".3", ".56", "-.3s"], [".54", ".86", "-.8s"], [".65", "1", "-.4s"],
    [".44", ".9", "-1s"], [".29", ".65", "-.7s"]
  ].map(([low, high, delay]) => `<i style="--low:${low};--high:${high};--delay:${delay}"></i>`).join("");
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <h1 id="hero-title">Sua música.<br><span>Seus créditos<i>.</i></span></h1>
      <p>Registre faixas e organize os créditos em um só lugar.</p>
      ${button("Novo registro", "new-record", { name: "plus", style: "btn-dark" })}
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="art-dot-field"></div><div class="art-orbit"></div>
      <div class="art-object">
        <div class="record-sleeve"><span class="sleeve-grooves"></span><span class="sleeve-bolt"></span><span class="sleeve-lines"></span></div>
        <div class="vinyl"><div class="vinyl-label"><i></i><i></i></div></div>
      </div>
      <span class="art-spark spark-one">${icon("spark")}</span>
      <span class="art-spark spark-two">${icon("spark")}</span>
      <span class="art-spark spark-three">${icon("spark")}</span>
      <span class="beat-sticker">${bars}</span>
    </div>
  </section>`;
}

function renderStats() {
  const records = currentRecords().filter(record => !filters.artist || personKey(record.artist) === filters.artist);
  const cards = [
    ["all", "Registros", "disc", "var(--purple)", records.length],
    ["pending", "Aguardando aceite", "clock", "#ffdf78", records.filter(r => recordStatus(r) === "pending").length],
    ["complete", "Concluídos", "checkCircle", "var(--lime)", records.filter(r => recordStatus(r) === "complete").length]
  ];
  $("#stats").innerHTML = cards.map(([key, label, glyph, tone, count], index) => `
    <button type="button" class="stat-card" data-action="status" data-status="${key}"
      aria-pressed="${filters.status === key && key !== "all"}"
      style="--tone:${tone};--stagger:${index * 55}ms">
      <span class="stat-icon">${icon(glyph, 23)}</span>
      <span><strong class="stat-number">${count}</strong><span class="stat-label">${label}</span></span>
      <span class="stat-arrow">${icon("arrowUp", 14)}</span>
    </button>`).join("");
}

function artistOptions() {
  const byKey = new Map();
  for (const record of currentRecords()) {
    if (record.artist) byKey.set(personKey(record.artist), record.artist.display);
  }
  const choices = [...byKey.entries()].sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));
  return '<option value="">Todos os artistas</option>' + choices.map(([key, display]) => `
    <option value="${escapeHTML(key)}" ${key === filters.artist ? "selected" : ""}>${escapeHTML(display)}</option>`).join("");
}

function renderRecords() {
  main.innerHTML = `${hero()}
    <div class="stats" id="stats" role="group" aria-label="Resumo dos registros"></div>
    <section class="catalog" aria-labelledby="records-title">
      <div class="catalog-head">
        <h2 id="records-title">Meus registros</h2>
        <div class="catalog-filters">
          <label class="control-wrap">${icon("search", 16)}
            <input type="search" id="track-search" aria-label="Buscar faixa" placeholder="Buscar faixa…" value="${escapeHTML(filters.query)}">
          </label>
          ${account().mode === "label" ? `<label class="control-wrap">${icon("person", 16)}
            <select id="artist-filter" aria-label="Artista">${artistOptions()}</select></label>` : ""}
          <label class="control-wrap">${icon("filter", 15)}
            <select id="status-filter" aria-label="Status">${["all", "pending", "complete", "draft", "declined"].map(key => `<option value="${key}" ${key === filters.status ? "selected" : ""}>${statusNames[key]}</option>`).join("")}</select>
          </label>
        </div>
      </div>
      <div class="table-card" id="records-result"></div>
    </section>`;
  renderStats();
  renderRecordRows();
}

function emptyState(glyph, title, description, additional = "") {
  return `<div class="empty-state"><span class="stat-icon">${icon(glyph, 22)}</span>
    <h3>${title}</h3><p>${description}</p>${additional}</div>`;
}

function renderRecordRows() {
  const records = currentRecords();
  const query = normalize(filters.query);
  const result = records.filter(record =>
    (!filters.artist || personKey(record.artist) === filters.artist) &&
    (filters.status === "all" || recordStatus(record) === filters.status) &&
    (!query || normalize(`${record.title} ${record.artist?.display || ""}`).includes(query))
  ).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  if (!result.length) {
    $("#records-result").innerHTML = records.length
      ? emptyState("search", "Nenhuma faixa encontrada", "Tente outro nome de faixa ou limpe os filtros.", button("Limpar filtros", "clear-filters"))
      : emptyState("disc", "Seu catálogo está vazio", "Adicione uma faixa para começar.", button("Novo registro", "new-record", { name: "plus", style: "btn-yellow" }));
    return;
  }
  $("#records-result").innerHTML = `<table class="records-table" aria-label="Meus registros">
    <thead><tr><th scope="col">Faixa</th><th scope="col">Artista</th><th scope="col">Status</th><th scope="col">Atualizado</th><th scope="col" aria-label="Abrir"></th></tr></thead>
    <tbody>${result.map(record => {
      const artist = escapeHTML(record.artist?.display || "A definir");
      const title = escapeHTML(record.title);
      const action = `data-action="open-record" data-id="${record.id}"`;
      return `<tr ${action}>
        <td><span class="track-cell">${artwork(record.art)}<span><strong class="track-title">${title}</strong>
          <small class="track-sub">${escapeHTML(record.type)}</small><small class="track-artist-mobile">${artist}</small></span></span></td>
        <td>${artist}</td><td>${statusPill(recordStatus(record))}</td>
        <td class="record-date"><time datetime="${record.updatedAt}">${formattedDate(record.updatedAt)}</time></td>
        <td><button type="button" class="row-arrow" ${action} aria-label="Abrir ${title}">${icon("chevron", 16)}</button></td></tr>`;
    }).join("")}</tbody>
  </table>`;
}

function renderInvites() {
  const received = inbox();
  const sent = state.invitations.filter(invite => invite.ownerId === account().id);
  const pending = received.filter(invite => invite.decision === "pending").length;
  const selection = inviteTab === "received" ? received : sent;
  const invitations = [...selection].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  main.innerHTML = `<section class="page-head">
    <span class="stat-icon">${icon("mail", 26)}</span><div><h1>Convites</h1>
    <p>Revise sua participação e acompanhe os aceites das suas faixas.</p></div>
  </section>
  <div class="invite-tabs" role="group" aria-label="Tipo de convite">
    <button type="button" data-action="invite-tab" data-tab="received" aria-pressed="${inviteTab === "received"}">Recebidos ${pending ? `<span class="nav-count">${pending}</span>` : ""}</button>
    <button type="button" data-action="invite-tab" data-tab="sent" aria-pressed="${inviteTab === "sent"}">Enviados</button>
  </div>
  <div class="invite-list">${invitations.length ? invitations.map(invite => {
    const record = recordById(invite.recordId);
    const receivedInvite = inviteTab === "received";
    const description = receivedInvite ? `De ${invite.sender}` : `Para ${invite.recipient.display}`;
    const label = receivedInvite && invite.decision === "pending" ? "Revisar" : "Ver convite";
    return `<article class="invite-row">${artwork(record.art)}
      <div><strong class="list-title">${escapeHTML(record.title)}</strong><span class="list-sub">${escapeHTML(description)} · ${formattedDate(invite.createdAt)}</span></div>
      ${statusPill(invite.decision, invite.decision === "pending" ? "Pendente" : statusNames[invite.decision])}
      ${button(label, "open-invite", { style: receivedInvite && invite.decision === "pending" ? "btn-yellow" : "",
        attributes: `data-id="${invite.id}" aria-label="${label} de ${escapeHTML(record.title)}"` })}
    </article>`;
  }).join("") : `<div class="table-card">${emptyState("mail", inviteTab === "received" ? "Nenhum convite recebido" : "Nenhum convite enviado",
    inviteTab === "received" ? "Aqui chegam os convites para revisar sua participação." : "Os convites aparecem aqui assim que você envia um registro.")}</div>`}</div>`;
}

function render() {
  renderChrome();
  if (currentTab === "records") renderRecords();
  else renderInvites();
}

function navigate(tab) {
  currentTab = tab;
  render();
  window.scrollTo(0, 0);
}

function changeAccount(accountId) {
  state.activeId = accountId;
  currentTab = "records";
  inviteTab = "received";
  filters = { query: "", status: "all", artist: "" };
  persist();
  dismissModal();
  render();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function showToast(message, warning = false) {
  const toast = $("#toast");
  clearTimeout(toastTimer);
  toast.innerHTML = `${icon(warning ? "bell" : "checkCircle", 17)}<span>${escapeHTML(message)}</span>`;
  toast.className = warning ? "toast show warning" : "toast show";
  toastTimer = setTimeout(() => { toast.className = "toast"; }, 3600);
}

function showModal(title, glyph, body, { footer = "", kind = "", color = "", focus = "" } = {}) {
  const isOpen = modal.open;
  if (!isOpen) modalTrigger = document.activeElement;
  modal.className = kind;
  modal.innerHTML = `<div class="modal-shell">
    <header class="modal-head"${color ? ` style="--modal-color:${color}"` : ""}>
      <span class="head-icon">${icon(glyph, 19)}</span>
      <h2 id="modal-title" tabindex="-1">${escapeHTML(title)}</h2>
      <button type="button" class="icon-button" data-action="close" aria-label="Fechar">${icon("close", 17)}</button>
    </header>
    <div class="modal-body ${kind === "drawer" && glyph === "help" ? "assistant-body" : ""}">${body}</div>
    ${footer ? `<footer class="modal-footer">${footer}</footer>` : ""}
  </div>`;
  if (!isOpen) modal.showModal();
  const focusTarget = focus && $(focus, modal) || $("#modal-title", modal);
  focusTarget.focus({ preventScroll: true });
}

function dismissModal() {
  if (modal.open) modal.close();
}

modal.addEventListener("close", () => {
  if (modalTrigger?.isConnected) modalTrigger.focus({ preventScroll: true });
  wizard = null;
  openInvite = null;
});

modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  const bounds = modal.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    dismissModal();
  }
});

function error(message, field = "") {
  const output = $("[data-error]", modal);
  if (output) {
    output.hidden = false;
    output.textContent = message;
  }
  if (field) {
    const input = $(field, modal);
    input?.setAttribute("aria-invalid", "true");
    input?.focus();
  }
}

function field(id, label, options = {}) {
  const { value = "", type = "text", placeholder = "", max = 100, required = false, extra = "" } = options;
  return `<div class="field"><label for="${id}">${label}</label>
    <input id="${id}" name="${id}" type="${type}" maxlength="${max}" value="${escapeHTML(value)}"
      ${placeholder ? `placeholder="${escapeHTML(placeholder)}"` : ""} ${required ? "required" : ""} ${extra}></div>`;
}

function options(values, selection) {
  return values.map(value => `<option value="${escapeHTML(value)}" ${selection === value ? "selected" : ""}>${escapeHTML(value)}</option>`).join("");
}

function errorSlot() {
  return '<p class="error" data-error role="alert" hidden></p>';
}

function startWizard(record) {
  const now = new Date().toISOString();
  const base = record ? structuredClone(record) : {
    id: id(), ownerId: account().id, mode: account().mode, title: "", type: "Fonograma",
    artist: null, art: currentRecords().length % tones.length, credits: [], release: "",
    code: "", notes: "", phase: "draft", createdAt: now, updatedAt: now
  };
  wizard = {
    record: base, step: 0, artistQuery: base.artist?.display || "", creditQuery: "",
    manual: null, autoCreditId: null
  };
  renderWizard(base.artist ? "#track-title" : "#artist-lookup");
}

function wizardProgress(step) {
  return `<div class="wizard-progress" aria-label="Etapas do registro">${["Faixa", "Créditos", "Revisão"].map((label, index) => `
    <div class="wizard-step ${index < step ? "done" : ""}" ${index === step ? 'aria-current="step"' : ""}>
      <span>${index < step ? icon("check", 14) : index + 1}</span>${label}
    </div>`).join("")}</div>`;
}

function personDetails(person) {
  const details = person.name !== person.display ? [person.name] : [];
  if (person.association && person.association !== "Sem associação") details.push(person.association);
  if (person.ipi) details.push(`IPI ${person.ipi}`);
  return details.join(" · ") || "Cadastro manual";
}

function sampleOptions(person) {
  const matches = templates.map((template, index) => ({ ...template, index })).filter(template => template.person === person.id);
  if (!matches.length) return "";
  return `<div class="sample-box"><p class="hint">Faixas de demonstração. Selecione para preencher os créditos.</p>
    ${matches.map(template => `<button type="button" class="sample-button" data-action="apply-template" data-index="${template.index}">
      <span><strong class="list-title">${escapeHTML(template.title)}</strong><span class="list-sub">${template.type} · ${template.credits.length} créditos</span></span>
      ${icon("arrowRight", 16)}
    </button>`).join("")}</div>`;
}

function renderTrackStep() {
  const record = wizard.record;
  const artist = record.artist;
  return `<div class="form-grid">
    ${errorSlot()}
    ${artist ? `<div class="field"><span class="field-label">Artista principal</span>
      <div class="person-chip">${avatar(artist)}<span><strong class="list-title">${escapeHTML(artist.display)}</strong>
      <span class="list-sub">${escapeHTML(personDetails(artist))}</span></span>
      ${button("Trocar", "clear-artist", { style: "btn-ghost" })}</div></div>${sampleOptions(artist)}`
      : `<div class="field lookup">
        <label for="artist-lookup">Artista principal</label>
        <input id="artist-lookup" maxlength="100" autocomplete="off" placeholder="Busque pelo nome artístico ou civil"
          value="${escapeHTML(wizard.artistQuery)}" aria-controls="artist-results">
        <div class="lookup-menu" id="artist-results" hidden></div>
        <span class="hint">Catálogo fictício de UBC e Abramus. Experimente Luna Nox ou Davi Brasa.</span>
      </div>`}
    ${field("track-title", "Nome da faixa", { value: record.title, placeholder: "Ex. Noite em Loop", required: true, max: 120, extra: 'data-wizard-field="title"' })}
    <div class="form-pair">
      <div class="field"><label for="record-type">Tipo de registro</label>
        <select id="record-type" data-wizard-field="type">${options(["Fonograma", "Obra musical"], record.type)}</select></div>
      ${field("track-release", "Data de lançamento (opcional)", { value: record.release, type: "date", extra: 'data-wizard-field="release"' })}
    </div>
    ${field("track-code", record.type === "Fonograma" ? "ISRC (opcional)" : "ISWC (opcional)", { value: record.code, max: 32, extra: 'data-wizard-field="code"' })}
    <div class="field"><label for="track-notes">Observações (opcional)</label>
      <textarea id="track-notes" data-wizard-field="notes" maxlength="600" rows="2" placeholder="Detalhes da faixa ou da liberação">${escapeHTML(record.notes)}</textarea></div>
  </div>`;
}

function renderCreditsStep() {
  const credits = wizard.record.credits;
  return `<div class="form-grid">
    ${errorSlot()}
    <div class="credit-top"><h3 class="section-title">Quem participou?</h3>
      ${credits.length > 1 ? '<button type="button" class="plain-link" data-action="equal-splits">Dividir igualmente</button>' : ""}
    </div>
    <p class="hint">Escolha a função e o percentual de cada crédito. A soma deve fechar em 100%.</p>
    <div class="credit-list">${credits.map(credit => `<div class="credit-row">
      <div class="credit-person">${avatar(credit.person)}<div><strong class="list-title">${escapeHTML(credit.person.display)}</strong>
        <span class="list-sub">${escapeHTML(credit.person.association && credit.person.association !== "Sem associação" ? credit.person.association : credit.person.email)}</span></div></div>
      <div class="field"><label for="role-${credit.id}">Função</label>
        <select id="role-${credit.id}" data-credit-role="${credit.id}">${options(roles, credit.role)}</select>
      </div>
      <div class="field credit-number"><label for="share-${credit.id}">Participação</label>
        <input id="share-${credit.id}" data-credit-share="${credit.id}" value="${percentInput(credit.share)}" inputmode="decimal" maxlength="6" placeholder="0">
        <span aria-hidden="true">%</span>
      </div>
      <button type="button" class="icon-button remove-credit" data-action="remove-credit" data-id="${credit.id}" aria-label="Remover crédito de ${escapeHTML(credit.person.display)}">${icon("close", 15)}</button>
    </div>`).join("")}</div>
    <div class="split-bar" id="split-bar">
      <div class="split-header"><span>Total das participações</span><output id="split-value" aria-live="polite"></output></div>
      <div class="split-track" aria-hidden="true"><div class="split-fill" id="split-fill"></div></div>
    </div>
    ${wizard.manual ? `<div class="manual-credit">
      <div class="form-pair">
      ${field("manual-name", "Nome", { value: wizard.manual.name, required: true })}
      ${field("manual-email", "E-mail para convite", { value: wizard.manual.email, type: "email", max: 160, required: true })}
      </div>
      <div class="credit-top">
        ${button("Adicionar pessoa", "add-manual", { name: "plus", style: "btn-yellow" })}
        <button type="button" class="plain-link" data-action="cancel-manual">Cancelar</button>
      </div>
    </div>` : `<div class="field lookup">
      <label for="credit-lookup">Adicionar pessoa</label>
      <input id="credit-lookup" maxlength="100" autocomplete="off" placeholder="Nome artístico ou civil"
        value="${escapeHTML(wizard.creditQuery)}" aria-controls="credit-results">
      <div class="lookup-menu" id="credit-results" hidden></div>
      <span class="hint">Associe uma pessoa pelo catálogo de teste ou <button type="button" class="plain-link" data-action="manual-credit">adicione manualmente</button>.</span>
    </div>`}
  </div>`;
}

function renderReviewStep() {
  const record = wizard.record;
  const sender = senderFor(record);
  return `<div class="form-grid">
    ${errorSlot()}
    ${trackSummary(record, "Revisão")}
    <p class="modal-intro">Ao enviar, cada pessoa creditada recebe um convite no protótipo com a minuta e o seu percentual.</p>
    <div><h3 class="section-title">Minutas por participante</h3>
      ${groupCredits(record.credits).map(group => `
        <details class="contract-option">
          <summary><span>${escapeHTML(group.person.display)}</span><strong>${percent(totalShare(group.credits))}</strong></summary>
          ${contractMarkup(record, sender, group.person, group.credits)}
        </details>`).join("")}
    </div>
  </div>`;
}

function renderWizard(focus = "") {
  const steps = [renderTrackStep, renderCreditsStep, renderReviewStep];
  const back = wizard.step > 0 ? button("Voltar", "wizard-back", { name: "arrowLeft", style: "btn-ghost" }) : "";
  const next = wizard.step < 2
    ? button("Continuar", "wizard-next", { name: "arrowRight", style: "btn-yellow" })
    : button("Enviar convites", "publish-record", { name: "send", style: "btn-yellow" });
  const footer = button("Salvar rascunho", "save-draft", { style: "btn-ghost footer-push", name: "file" }) + back + next;
  const isDraft = Boolean(recordById(wizard.record.id));
  showModal(isDraft ? "Editar rascunho" : "Novo registro", "disc", wizardProgress(wizard.step) + steps[wizard.step](), {
    kind: "wide", footer, focus
  });
  if (wizard.step === 1) updateSplit();
  if (wizard.step === 0 && !wizard.record.artist && wizard.artistQuery) fillLookup("artist", wizard.artistQuery);
  if (wizard.step === 1 && !wizard.manual && wizard.creditQuery) fillLookup("credit", wizard.creditQuery);
}

function fillLookup(kind, value) {
  const target = $(`#${kind}-results`, modal);
  if (!target) return;
  const query = normalize(value);
  if (!query) {
    target.hidden = true;
    target.innerHTML = "";
    return;
  }
  const candidates = directory().filter(person => query.split(/\s+/).every(part =>
    normalize(`${person.display} ${person.name}`).includes(part)
  )).slice(0, 6);
  const action = kind === "artist" ? "pick-artist" : "pick-credit";
  target.innerHTML = candidates.map(person => `
    <button type="button" data-action="${action}" data-id="${person.id}">
      ${avatar(person)}<span><strong class="list-title">${escapeHTML(person.display)}</strong>
      <span class="list-sub">${escapeHTML(personDetails(person))}</span></span></button>`).join("");
  if (!candidates.length) {
    const manualAction = kind === "artist" ? "manual-artist" : "manual-credit";
    target.innerHTML = `<button type="button" data-action="${manualAction}">${icon("plus", 15)}
      <span><strong class="list-title">Adicionar “${escapeHTML(value.trim())}”</strong>
      <span class="list-sub">Cadastro manual</span></span></button>`;
  }
  target.hidden = false;
}

function pickArtist(person) {
  wizard.record.artist = { ...person };
  wizard.artistQuery = person.display;
  if (!wizard.record.credits.length && person.email) {
    const credit = makeCredit(person, defaultRole(wizard.record.type), 10000);
    wizard.record.credits.push(credit);
    wizard.autoCreditId = credit.id;
  }
  renderWizard("#track-title");
}

function defaultRole(type) {
  return type === "Fonograma" ? "Intérprete" : "Compositor(a)";
}

function clearArtist() {
  const { record, autoCreditId } = wizard;
  if (autoCreditId && record.credits.length === 1 && record.credits[0].id === autoCreditId) {
    record.credits = [];
  }
  record.artist = null;
  wizard.artistQuery = "";
  wizard.autoCreditId = null;
  renderWizard("#artist-lookup");
}

function applyTemplate(index) {
  const template = templates[index];
  const record = wizard.record;
  record.title = template.title;
  record.type = template.type;
  record.code = "";
  record.credits = template.credits.map(([person, role, share]) => makeCredit(people[person], role, share));
  wizard.autoCreditId = null;
  renderWizard("#track-title");
}

function addCredit(person) {
  wizard.record.credits.push(makeCredit(person, defaultRole(wizard.record.type), wizard.record.credits.length ? 0 : 10000));
  wizard.manual = null;
  wizard.creditQuery = "";
  renderWizard("#credit-lookup");
}

function updateSplit() {
  const bar = $("#split-bar", modal);
  if (!bar || !wizard) return;
  const sum = totalShare(wizard.record.credits);
  const valid = wizard.record.credits.every(credit => credit.share !== null);
  bar.dataset.state = sum > 10000 ? "over" : valid && sum === 10000 ? "complete" : "partial";
  $("#split-fill", modal).style.width = `${Math.min(100, sum / 100)}%`;
  $("#split-value", modal).textContent = percent(sum);
}

function divideEqually() {
  const credits = wizard.record.credits;
  const equal = Math.floor(10000 / credits.length);
  const remainder = 10000 % credits.length;
  credits.forEach((credit, index) => { credit.share = equal + (index < remainder ? 1 : 0); });
  renderWizard(`#share-${credits[0].id}`);
}

function trackValidation() {
  if (!wizard.record.artist) {
    error("Selecione o artista ou adicione o nome manualmente.", "#artist-lookup");
    return false;
  }
  if (!wizard.record.title.trim()) {
    error("Informe o nome da faixa.", "#track-title");
    return false;
  }
  return true;
}

function validateCredits() {
  const credits = wizard.record.credits;
  if (!credits.length) {
    error("Adicione pelo menos uma pessoa creditada.", "#credit-lookup");
    return false;
  }
  const invalidShare = credits.find(credit => credit.share === null);
  if (invalidShare) {
    error("Use percentuais de 0 a 100, com até duas casas decimais.", `#share-${invalidShare.id}`);
    return false;
  }
  if (totalShare(credits) !== 10000) {
    error(`O total está em ${percent(totalShare(credits))}. Ajuste para 100%.`, `#share-${credits[0].id}`);
    return false;
  }
  return true;
}

function groupCredits(credits) {
  const groups = new Map();
  for (const credit of credits) {
    const key = personKey(credit.person);
    if (!groups.has(key)) groups.set(key, { person: credit.person, credits: [] });
    groups.get(key).credits.push(credit);
  }
  return [...groups.values()];
}

function senderFor(record) {
  const profile = account();
  return record.mode === "label" ? profile.label || profile.display : profile.display;
}

function storeRecord(send) {
  const record = wizard.record;
  record.title = record.title.trim();
  if (!record.title) {
    wizard.step = 0;
    renderWizard("#track-title");
    error("Informe o nome da faixa para salvar.", "#track-title");
    return;
  }
  if (send && !validateCredits()) return;
  const existing = state.records.findIndex(item => item.id === record.id);
  if (existing !== -1 && state.records[existing].phase !== "draft") return;

  record.updatedAt = new Date().toISOString();
  record.phase = send ? "sent" : "draft";
  if (existing === -1) state.records.unshift(record);
  else state.records[existing] = record;
  const groups = send ? groupCredits(record.credits) : [];
  for (const group of groups) {
    state.invitations.push({
      id: id(), recordId: record.id, ownerId: record.ownerId, sender: senderFor(record),
      recipient: { ...group.person }, creditIds: group.credits.map(credit => credit.id),
      decision: "pending", createdAt: record.updatedAt, readAt: null, decidedAt: null
    });
  }
  persist();
  dismissModal();
  currentTab = "records";
  filters = { query: "", status: "all", artist: "" };
  render();
  showToast(send ? (groups.length === 1 ? "1 convite criado no protótipo." : `${groups.length} convites criados no protótipo.`) : "Rascunho salvo.", !storageAvailable);
}

function trackSummary(record, subtitle = "") {
  const details = [record.artist?.display || "Artista a definir", record.type, record.code, subtitle].filter(Boolean).join(" · ");
  return `<div class="summary-card">${artwork(record.art)}
    <div><strong>${escapeHTML(record.title)}</strong><small>${escapeHTML(details)}</small></div>
  </div>`;
}

function showRecord(recordId) {
  const record = recordById(recordId);
  if (!record || record.ownerId !== account().id) return;
  const status = recordStatus(record);
  const invitations = recordInvitations(record.id);
  const credits = record.credits.map(credit => {
    const invite = invitations.find(item => item.creditIds.includes(credit.id));
    return `<li><span><strong class="list-title">${escapeHTML(credit.person.display)}</strong>
      <span class="list-sub">${escapeHTML(credit.role)} · ${credit.share === null ? "Percentual a definir" : percent(credit.share)}</span></span>
      ${invite ? statusPill(invite.decision, invite.decision === "pending" ? "Pendente" : statusNames[invite.decision]) : ""}</li>`;
  }).join("");
  const body = `${trackSummary(record)}
    <section class="detail-section">
      ${statusPill(status)}<p class="meta-line">Atualizado em ${formattedDate(record.updatedAt)}${record.release ? ` · Lançamento ${formattedDate(record.release)}` : ""}</p>
      ${record.notes ? `<p class="meta-line">${escapeHTML(record.notes)}</p>` : ""}
    </section>
    <section class="detail-section"><h3>Créditos e participações</h3>
      ${credits ? `<ul class="detail-list">${credits}</ul>` : '<p class="hint">Adicione os titulares para definir as participações.</p>'}
    </section>`;
  const footer = status === "draft"
    ? button("Continuar rascunho", "edit-record", { name: "arrowRight", style: "btn-yellow", attributes: `data-id="${record.id}"` })
    : button("Ver convites enviados", "go-sent", { name: "mail", style: "btn-yellow" });
  showModal("Detalhes do registro", "disc", body, { footer });
}

function contractContent(record, sender, person, credits) {
  const participation = percent(totalShare(credits));
  const contributions = credits.map(credit => `${credit.role} (${percent(credit.share)})`).join(", ");
  return {
    title: "Minuta de liberação de participação",
    sections: [
      ["Partes e faixa", `${sender} propõe a ${person.name} a liberação da contribuição descrita abaixo para “${record.title}”, de ${record.artist?.display || "artista a definir"} (${record.type.toLowerCase()}).`],
      ["Créditos", `O nome de crédito é ${person.display}. A participação individual neste acordo é de ${participation}, distribuída entre as funções ${contributions}.`],
      ["Liberação proposta", `A autorização proposta se limita ao uso da contribuição identificada nesta faixa, com o crédito e a participação descritos acima.`],
      ["Aceite", "Esta minuta acompanha o convite de teste. A liberação definitiva depende da formalização entre as partes."]
    ]
  };
}

function contractMarkup(record, sender, person, credits) {
  const contract = contractContent(record, sender, person, credits);
  return `<article class="contract-paper"><h3>${contract.title}</h3>
    ${contract.sections.map(([label, value]) => `<p><strong>${label}.</strong> ${escapeHTML(value)}</p>`).join("")}
  </article>`;
}

function downloadContract(invite) {
  const record = recordById(invite.recordId);
  const contract = contractContent(record, invite.sender, invite.recipient, record.credits.filter(credit => invite.creditIds.includes(credit.id)));
  const sections = contract.sections.map(([heading, value]) => `${heading}\n${value}`).join("\n\n");
  const decision = invite.decidedAt ? `\n\n${statusNames[invite.decision]} no protótipo em ${formattedDate(invite.decidedAt)}.\n` : "";
  const file = new Blob([contract.title + "\n\n" + sections + decision], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(file);
  link.href = url;
  link.download = `minuta-${normalize(record.title).replace(/[^a-z0-9]+/g, "-").slice(0, 55) || "registro"}.txt`;
  modal.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function showInvite(inviteId, simulation = false) {
  const invite = state.invitations.find(item => item.id === inviteId);
  if (!invite || (!receives(invite) && invite.ownerId !== account().id)) return;
  const pending = invite.decision === "pending";
  const isRecipient = receives(invite);
  const isSender = invite.ownerId === account().id;
  const canRespond = pending && (isRecipient || isSender && simulation);
  if (isRecipient && !invite.readAt) {
    invite.readAt = new Date().toISOString();
    persist();
    renderChrome();
  }
  openInvite = { id: inviteId, canRespond, simulation };
  const record = recordById(invite.recordId);
  const credits = record.credits.filter(credit => invite.creditIds.includes(credit.id));
  const body = `<div class="form-grid">
    ${errorSlot()}
    ${trackSummary(record)}
    <div class="credit-top"><p class="meta-line">De ${escapeHTML(invite.sender)} para ${escapeHTML(invite.recipient.display)}</p>
      ${statusPill(invite.decision, pending ? "Pendente" : statusNames[invite.decision])}
    </div>
    ${simulation ? '<p class="notice">Simulação do destinatário. A decisão que você testar será gravada neste navegador.</p>' : ""}
    ${contractMarkup(record, invite.sender, invite.recipient, credits)}
    ${canRespond ? '<label class="check-line"><input type="checkbox" id="terms-confirm"><span>Li e concordo com a minuta desta participação.</span></label>' : ""}
    ${invite.decidedAt ? `<p class="meta-line">Decisão registrada em ${formattedDate(invite.decidedAt)}${invite.simulated ? " por simulação" : ""}.</p>` : ""}
    </div>`;
  const actions = canRespond ? button("Recusar", "decline-invite", { style: "btn-ghost btn-danger" }) +
    button("Aceitar registro", "accept-invite", { name: "check", style: "btn-yellow", attributes: 'id="accept-invite" disabled' })
    : isSender && pending ? button("Simular como destinatário", "simulate-invite", { name: "person", style: "btn-yellow" }) : "";
  const footer = button("Baixar minuta", "download-terms", { name: "download", style: "btn-ghost footer-push" }) + actions;
  showModal("Convite de registro", "mail", body, { footer, color: "var(--purple)", kind: "wide" });
}

function decideInvite(decision) {
  if (!openInvite?.canRespond) return;
  const invite = state.invitations.find(item => item.id === openInvite.id);
  if (!invite || invite.decision !== "pending") return;
  if (decision === "accepted" && !$("#terms-confirm", modal)?.checked) {
    error("Confirme a leitura da minuta para aceitar.", "#terms-confirm");
    return;
  }
  const now = new Date().toISOString();
  Object.assign(invite, { decision, decidedAt: now, readAt: now, simulated: openInvite.simulation });
  recordById(invite.recordId).updatedAt = now;
  persist();
  dismissModal();
  render();
  showToast(decision === "accepted" ? "Aceite registrado no protótipo." : "Convite recusado.", !storageAvailable);
}

function showNotifications() {
  const invites = [...inbox()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const body = invites.length ? `<div class="notification-list">${invites.map(invite => {
    const record = recordById(invite.recordId);
    return `<button type="button" class="notification-item ${invite.readAt ? "" : "unread"}" data-action="open-invite" data-id="${invite.id}">
      ${artwork(record.art)}
      <span><strong class="list-title">${escapeHTML(record.title)}</strong>
      <span class="list-sub">${invite.readAt ? "" : "Novo convite · "}${escapeHTML(invite.sender)} · ${formattedDate(invite.createdAt)}</span></span>
      ${icon("chevron", 16)}</button>`;
  }).join("")}</div>` : emptyState("bell", "Sem notificações", "Novos convites aparecerão aqui.");
  showModal("Notificações", "bell", body, { kind: "drawer", color: "var(--purple)" });
}

function showAccount() {
  const profile = account();
  const isDemo = profile.id === "demo";
  const others = state.accounts.filter(item => item.id !== profile.id);
  const download = /^https?:$/.test(location.protocol) ? `<a class="btn btn-ghost footer-push" href="${escapeHTML(location.pathname)}" download="registro-rapido.html">${icon("download", 15)}Baixar HTML</a>` : "";
  const body = `<div class="person-chip">${avatar(asPerson(profile))}
    <span><strong class="list-title">${escapeHTML(profile.display)}</strong>
    <span class="list-sub">${isDemo ? "Modo demonstração" : escapeHTML(profile.email)}</span></span></div>
    <div class="account-meta">
      <p class="hint">${isDemo ? "Crie uma conta de teste para começar com um catálogo próprio." : "Os dados deste perfil ficam neste navegador. O seletor no topo alterna entre Artista e Gravadora."}</p>
      ${!isDemo ? `<p class="meta-line">${escapeHTML(personDetails(asPerson(profile)))}${profile.label ? ` · Gravadora ${escapeHTML(profile.label)}` : ""}</p>` : ""}
    </div>
    ${others.length ? `<div class="account-options"><h3 class="section-title">Trocar conta</h3>
      ${others.map(item => `<button type="button" class="account-option" data-action="switch-account" data-id="${item.id}">
        ${avatar(asPerson(item))}<span><strong class="list-title">${item.id === "demo" ? "Demonstração" : escapeHTML(item.display)}</strong>
        <span class="list-sub">${escapeHTML(item.id === "demo" ? "Catálogo fictício" : item.email)}</span></span>${icon("chevron", 16)}
      </button>`).join("")}</div>` : ""}
    ${!storageAvailable ? '<p class="notice">Este navegador bloqueou o armazenamento. Os dados ficam disponíveis enquanto a aba estiver aberta.</p>' : ""}`;
  const footer = download + button(isDemo ? "Criar conta" : "Criar outra conta", "signup", { name: "plus", style: "btn-yellow" });
  showModal("Minha conta", "person", body, { footer, color: "var(--lime)" });
}

function showSignup() {
  const mode = account().mode === "label" ? "Gravadora" : "Artista";
  const body = `<p class="modal-intro">Crie um perfil local para testar seu próprio catálogo. Use dados fictícios.</p>
    <form id="signup-form" class="form-grid">
      ${errorSlot()}
      <div class="form-pair">
        ${field("signup-name", "Nome completo", { required: true, placeholder: "Ex. Ana Silva", extra: 'autocomplete="name"' })}
        ${field("signup-display", "Nome artístico ou público", { required: true, placeholder: "Ex. Ana Sol" })}
      </div>
      ${field("signup-email", "E-mail", { type: "email", required: true, max: 160, placeholder: "voce@exemplo.com", extra: 'autocomplete="email"' })}
      <div class="form-pair">
        <div class="field"><label for="signup-mode">Perfil inicial</label><select id="signup-mode" name="signup-mode">${options(["Artista", "Gravadora"], mode)}</select></div>
        ${field("signup-label", "Nome da gravadora", { required: mode === "Gravadora", placeholder: "Se aplicável" })}
      </div>
      <div class="form-pair">
        <div class="field"><label for="signup-association">Associação</label>
          <select id="signup-association" name="signup-association">${options(["Sem associação", "UBC", "Abramus", "Outra"], "Sem associação")}</select></div>
        ${field("signup-ipi", "IPI (opcional)", { max: 32 })}
      </div>
    </form>`;
  const footer = '<button type="submit" class="btn btn-yellow" form="signup-form">Criar conta ' + icon("arrowRight", 16) + "</button>";
  showModal("Criar conta", "person", body, { footer, focus: "#signup-name", color: "var(--lime)" });
}

function submitSignup(form) {
  const fields = new FormData(form);
  const value = name => String(fields.get("signup-" + name) || "").trim();
  const email = value("email");
  if (state.accounts.some(profile => normalize(profile.email) === normalize(email))) {
    error("Este e-mail já tem uma conta neste navegador.", "#signup-email");
    return;
  }
  for (const [name, message] of [["name", "Informe seu nome completo."], ["display", "Informe seu nome artístico ou público."]]) {
    if (!value(name)) {
      error(message, "#signup-" + name);
      return;
    }
  }
  const profile = {
    id: id(), name: value("name"), display: value("display"), email,
    association: value("association"), ipi: value("ipi"), label: value("label"),
    mode: value("mode") === "Gravadora" ? "label" : "artist"
  };
  if (profile.mode === "label" && !profile.label) {
    error("Informe o nome da gravadora.", "#signup-label");
    return;
  }
  state.accounts.push(profile);
  changeAccount(profile.id);
  showToast("Conta local criada.", !storageAvailable);
}

function showReclaim() {
  const records = currentRecords();
  const claims = state.claims.filter(claim => claim.ownerId === account().id);
  const body = `<p class="modal-intro">Solicite revisão de uma faixa, titularidade ou crédito.</p>
    <form id="reclaim-form" class="form-grid">
      ${errorSlot()}
      ${records.length ? `<div class="field"><label for="reclaim-track">Registro relacionado</label>
        <select id="reclaim-track" name="record"><option value="">Outra faixa</option>
        ${records.map(record => `<option value="${record.id}">${escapeHTML(record.title)}</option>`).join("")}</select></div>` : ""}
      <div id="reclaim-manual">${field("reclaim-title", "Nome da faixa", { required: true, max: 120 })}</div>
      <div class="field"><label for="reclaim-reason">Motivo</label>
        <select id="reclaim-reason" name="reason">${options(["Crédito ausente", "Titular incorreto", "Percentual incorreto", "Outro"], "Crédito ausente")}</select></div>
      ${field("reclaim-link", "Link de referência (opcional)", { type: "url", placeholder: "https://", max: 300 })}
      <div class="field"><label for="reclaim-details">O que precisa ser revisado?</label>
        <textarea id="reclaim-details" name="details" rows="3" maxlength="1000" required></textarea></div>
      <p class="hint">A solicitação fica no navegador como teste de acompanhamento.</p>
    </form>
    ${claims.length ? `<section class="detail-section"><h3>Minhas solicitações</h3>
      <ul class="claim-list">${[...claims].reverse().map(claim => `<li><div><strong class="list-title">${escapeHTML(claim.title)}</strong>
      <span class="list-sub">${escapeHTML(claim.reason)} · ${formattedDate(claim.createdAt)}</span>
      <span class="list-sub">${escapeHTML(claim.details)}</span></div>${statusPill("claim")}</li>`).join("")}</ul></section>` : ""}`;
  const footer = `<button type="submit" class="btn btn-purple" form="reclaim-form">${icon("reclaim", 16)} Registrar solicitação</button>`;
  showModal("Solicitar reclaim", "reclaim", body, { footer, color: "var(--purple)" });
}

function submitReclaim(form) {
  const values = new FormData(form);
  const record = recordById(values.get("record"));
  const title = record?.title || String(values.get("reclaim-title")).trim();
  const details = String(values.get("details")).trim();
  if (!title) {
    error("Informe o nome da faixa.", "#reclaim-title");
    return;
  }
  if (!details) {
    error("Descreva o que precisa ser revisado.", "#reclaim-details");
    return;
  }
  state.claims.push({
    id: id(), ownerId: account().id, title, details,
    recordId: record?.id || null, reason: values.get("reason"), reference: values.get("reclaim-link"),
    createdAt: new Date().toISOString()
  });
  persist();
  dismissModal();
  showToast("Solicitação registrada no protótipo.", !storageAvailable);
}

const helpTopics = {
  format: {
    question: "Obra ou fonograma?",
    answer: "Obra musical é a composição. Fonograma é uma gravação específica dessa obra. A mesma composição pode ter vários fonogramas. O ISRC identifica o fonograma e o ISWC identifica a obra.",
    sources: [["Abramus · ISRC", "https://www.abramus.org.br/musica/isrc/"]]
  },
  split: {
    question: "Como dividir 100%?",
    answer: "Na etapa Créditos, informe a função e o percentual de cada pessoa. Use até duas casas decimais. Dividir igualmente distribui o valor entre os créditos e acerta o arredondamento para que a soma dê 100%.",
    sources: []
  },
  accept: {
    question: "Como funciona o aceite?",
    answer: "Cada pessoa recebe um convite com a minuta, as funções e a participação dela. O registro fica concluído quando todos aceitam. Em Enviados, você pode simular a revisão de um convite.",
    sources: []
  },
  association: {
    question: "Onde faço o cadastro oficial?",
    answer: "Use o portal da associação à qual você está filiado para declarar ou consultar seu repertório. A busca neste protótipo usa um catálogo fictício para testar o preenchimento.",
    sources: [["UBC · Serviços ao associado", "https://www.ubc.org.br/guiadoassociado/servicos.html"],
      ["Abramus · Portal", "https://www.abramus.org.br/musica/portal-abramus/"]]
  },
  reclaim: {
    question: "Para que serve o reclaim?",
    answer: "Use Reclaim para registrar um pedido de revisão de crédito, titularidade ou percentual. Inclua o nome da faixa e explique o que precisa ser corrigido.",
    sources: []
  }
};

function showHelp() {
  const topic = helpTopics[helpState.faq];
  const body = `<p class="assistant-message">Escolha uma dúvida sobre registros ou leve sua própria pergunta ao ChatGPT.</p>
    <div class="faq-buttons" role="group" aria-label="Dúvidas comuns">
      ${Object.entries(helpTopics).map(([key, entry]) => `<button type="button" data-action="faq" data-topic="${key}" aria-pressed="${helpState.faq === key}">${entry.question}</button>`).join("")}
    </div>
    <div id="help-answer" class="form-grid" aria-live="polite">${topic ? `<p class="question-bubble">${topic.question}</p>
      <div class="assistant-message"><p>${topic.answer}</p>
      ${topic.sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`).join("")}</div>` : ""}</div>
    <div class="assistant-compose">
      <label for="assistant-question" class="field-label">Sua pergunta para o ChatGPT</label>
      <div class="form-pair">
        <textarea id="assistant-question" class="question-input" rows="2" maxlength="800" placeholder="Ex. O que é ISRC?">${escapeHTML(helpState.question)}</textarea>
        ${button("Copiar", "copy-question", { name: "copy", attributes: 'id="copy-question"' + (helpState.question.trim() ? "" : " disabled") })}
      </div>
      <span class="hint" id="copy-status" aria-live="polite">Cole a pergunta na conversa que abrir em outra aba.</span>
    </div>`;
  const footer = `<a class="btn btn-purple" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Abrir ChatGPT gratuito ${icon("arrowUp", 15)}</a>`;
  showModal("Assistente", "help", body, { kind: "drawer", footer, color: "var(--purple)" });
}

async function copyQuestion() {
  const input = $("#assistant-question", modal);
  const status = $("#copy-status", modal);
  const question = helpState.question.trim();
  if (!question) return;
  try {
    await navigator.clipboard.writeText(question);
    status.textContent = "Pergunta copiada. Cole no ChatGPT.";
  } catch {
    input.focus();
    input.select();
    status.textContent = "Pergunta selecionada. Use o comando de copiar do seu dispositivo.";
  }
}

function setMode(mode) {
  if (account().mode === mode) return;
  account().mode = mode;
  filters = { query: "", status: "all", artist: "" };
  persist();
  render();
  $(`[data-mode="${mode}"]`, $("#mode-switch")).focus({ preventScroll: true });
}

function setStatus(status, fromCard = false) {
  filters.status = fromCard && filters.status === status ? "all" : status;
  $("#status-filter").value = filters.status;
  renderStats();
  renderRecordRows();
  if (fromCard) $(`[data-status="${status}"]`, $("#stats")).focus({ preventScroll: true });
}

const actions = {
  nav: element => {
    navigate(element.dataset.tab);
    if (element.classList.contains("nav-button")) {
      $(`[data-tab="${currentTab}"]`, $("#side-nav")).focus({ preventScroll: true });
    }
  },
  mode: element => setMode(element.dataset.mode),
  status: element => setStatus(element.dataset.status, true),
  "clear-filters": () => {
    filters = { query: "", status: "all", artist: "" };
    renderRecords();
    $("#track-search").focus();
  },
  "invite-tab": element => {
    inviteTab = element.dataset.tab;
    renderInvites();
    $(`[data-action="invite-tab"][data-tab="${inviteTab}"]`, main).focus({ preventScroll: true });
  },
  "go-sent": () => {
    dismissModal();
    inviteTab = "sent";
    navigate("invites");
  },
  "new-record": () => startWizard(),
  "open-record": element => showRecord(element.dataset.id),
  "edit-record": element => startWizard(recordById(element.dataset.id)),
  "pick-artist": element => pickArtist(directory().find(person => person.id === element.dataset.id)),
  "clear-artist": clearArtist,
  "manual-artist": () => {
    const name = wizard.artistQuery.trim();
    pickArtist({ id: id(), display: name, name, email: "", association: "", ipi: "", tone: 0 });
  },
  "apply-template": element => applyTemplate(Number(element.dataset.index)),
  "pick-credit": element => addCredit(directory().find(person => person.id === element.dataset.id)),
  "manual-credit": () => {
    wizard.manual = { name: wizard.creditQuery.trim(), email: "" };
    renderWizard(wizard.manual.name ? "#manual-email" : "#manual-name");
  },
  "cancel-manual": () => {
    wizard.manual = null;
    wizard.creditQuery = "";
    renderWizard("#credit-lookup");
  },
  "add-manual": () => {
    const name = $("#manual-name", modal);
    const email = $("#manual-email", modal);
    if (!name.value.trim()) {
      error("Informe o nome da pessoa creditada.", "#manual-name");
      return;
    }
    if (!email.checkValidity()) {
      error("Informe um e-mail válido para o convite.", "#manual-email");
      return;
    }
    const person = directory().find(candidate => normalize(candidate.email) === normalize(email.value)) ||
      { id: id(), display: name.value.trim(), name: name.value.trim(), email: email.value.trim(), association: "", ipi: "", tone: 1 };
    addCredit(person);
  },
  "remove-credit": element => {
    wizard.record.credits = wizard.record.credits.filter(credit => credit.id !== element.dataset.id);
    renderWizard("#credit-lookup");
  },
  "equal-splits": divideEqually,
  "wizard-back": () => {
    wizard.step -= 1;
    renderWizard();
  },
  "wizard-next": () => {
    if (wizard.step === 0 && !trackValidation()) return;
    if (wizard.step === 1 && !validateCredits()) return;
    wizard.step += 1;
    renderWizard();
  },
  "save-draft": () => storeRecord(false),
  "publish-record": () => storeRecord(true),
  "open-invite": element => showInvite(element.dataset.id),
  "simulate-invite": () => showInvite(openInvite.id, true),
  "accept-invite": () => decideInvite("accepted"),
  "decline-invite": () => decideInvite("declined"),
  "download-terms": () => downloadContract(state.invitations.find(invite => invite.id === openInvite.id)),
  "copy-question": copyQuestion,
  faq: element => {
    helpState.faq = element.dataset.topic;
    showHelp();
    $(`[data-topic="${helpState.faq}"]`, modal).focus({ preventScroll: true });
  },
  account: showAccount,
  signup: showSignup,
  "switch-account": element => changeAccount(element.dataset.id),
  notifications: showNotifications,
  reclaim: showReclaim,
  help: showHelp,
  close: dismissModal
};

document.addEventListener("click", event => {
  const control = event.target.closest("[data-action]");
  if (control && !control.disabled) actions[control.dataset.action]?.(control);
});

document.addEventListener("input", event => {
  const input = event.target;
  input.removeAttribute("aria-invalid");
  if (input.id === "track-search") {
    filters.query = input.value;
    renderRecordRows();
  }
  if (input.id === "assistant-question") {
    helpState.question = input.value;
    $("#copy-question", modal).disabled = !input.value.trim();
  }
  if (!wizard) return;
  switch (input.id) {
    case "artist-lookup":
      wizard.artistQuery = input.value;
      fillLookup("artist", input.value);
      break;
    case "credit-lookup":
      wizard.creditQuery = input.value;
      fillLookup("credit", input.value);
      break;
    case "manual-name":
      wizard.manual.name = input.value;
      break;
    case "manual-email":
      wizard.manual.email = input.value;
      break;
  }
  if (input.dataset.creditShare) {
    const credit = wizard.record.credits.find(item => item.id === input.dataset.creditShare);
    credit.share = shareFromInput(input.value);
    updateSplit();
  }
  if (input.dataset.wizardField && input.dataset.wizardField !== "type") {
    wizard.record[input.dataset.wizardField] = input.value;
  }
});

document.addEventListener("change", event => {
  const input = event.target;
  switch (input.id) {
    case "status-filter":
      setStatus(input.value);
      break;
    case "artist-filter":
      filters.artist = input.value;
      renderStats();
      renderRecordRows();
      break;
    case "signup-mode":
      $("#signup-label", modal).required = input.value === "Gravadora";
      break;
    case "reclaim-track":
      $("#reclaim-manual", modal).hidden = Boolean(input.value);
      $("#reclaim-title", modal).required = !input.value;
      break;
    case "terms-confirm":
      $("#accept-invite", modal).disabled = !input.checked;
      break;
    case "record-type": {
      const record = wizard.record;
      record.type = input.value;
      const credit = record.credits.find(item => item.id === wizard.autoCreditId);
      if (credit) credit.role = defaultRole(record.type);
      $('label[for="track-code"]', modal).textContent = record.type === "Fonograma" ? "ISRC (opcional)" : "ISWC (opcional)";
      break;
    }
  }
  if (input.dataset.creditRole && wizard) {
    const credit = wizard.record.credits.find(item => item.id === input.dataset.creditRole);
    credit.role = input.value;
    if (wizard.autoCreditId === credit.id) wizard.autoCreditId = null;
  }
});

document.addEventListener("keydown", event => {
  const { target, key } = event;
  if (target.id !== "artist-lookup" && target.id !== "credit-lookup") return;
  const menu = $(`#${target.getAttribute("aria-controls")}`, modal);
  if (!menu || menu.hidden) return;
  if (key === "Escape") {
    event.preventDefault();
    menu.hidden = true;
  }
  if (key === "ArrowDown" || key === "Enter") {
    event.preventDefault();
    const first = $("button", menu);
    if (key === "Enter" && menu.childElementCount === 1) first?.click();
    else first?.focus();
  }
});

document.addEventListener("submit", event => {
  const form = event.target;
  if (form.id === "signup-form") {
    event.preventDefault();
    submitSignup(form);
  }
  if (form.id === "reclaim-form") {
    event.preventDefault();
    submitReclaim(form);
  }
});

persist();
render();
