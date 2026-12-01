// Site da Psicodata: lê os .md do próprio repositório, então qualquer texto
// que a equipe escrever nas seções dos diagramas aparece aqui automaticamente.
// A interface tem português e inglês; o conteúdo dos .md fica no idioma original (português).
import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs";

const DIAGRAMAS = [
  { id: "contexto", grupo: "Requisitos", titulo: "Diagrama de contexto", en: "Context diagram", arquivo: "01-requisitos/diagrama-contexto.md" },
  { id: "casos-de-uso", grupo: "Casos de uso", titulo: "Diagrama de casos de uso", en: "Use case diagram", arquivo: "02-casos-de-uso/diagrama-casos-de-uso.md" },
  { id: "classes", grupo: "Estrutura", titulo: "Classes de domínio", en: "Domain classes", arquivo: "03-estrutura/classes-dominio.md" },
  { id: "objetos", grupo: "Estrutura", titulo: "Objetos - agendamento confirmado", en: "Objects - confirmed appointment", arquivo: "03-estrutura/diagrama-objetos.md" },
  { id: "estados-agendamento", grupo: "Estrutura", titulo: "Estados - Agendamento", en: "States - Appointment", arquivo: "03-estrutura/estados-agendamento.md" },
  { id: "estados-usuario", grupo: "Estrutura", titulo: "Estados - Usuario", en: "States - User", arquivo: "03-estrutura/estados-usuario.md" },
  { id: "sequencia-uc01", grupo: "Comportamento", titulo: "Sequência - UC-01 Autenticar", en: "Sequence - UC-01 Authenticate", arquivo: "04-comportamento/sequencia-UC-01-autenticar.md" },
  { id: "sequencia-uc04", grupo: "Comportamento", titulo: "Sequência - UC-04 Permissões", en: "Sequence - UC-04 Permissions", arquivo: "04-comportamento/sequencia-UC-04-gerenciar-permissoes.md" },
  { id: "sequencia-uc11", grupo: "Comportamento", titulo: "Sequência - UC-11 Agendar", en: "Sequence - UC-11 Schedule", arquivo: "04-comportamento/sequencia-UC-11-agendar-consulta.md" },
  { id: "sequencia-uc13", grupo: "Comportamento", titulo: "Sequência - UC-13 Cancelar", en: "Sequence - UC-13 Cancel", arquivo: "04-comportamento/sequencia-UC-13-cancelar-e-notificar.md" },
  { id: "comunicacao", grupo: "Comportamento", titulo: "Comunicação - cancelamento", en: "Communication - cancellation", arquivo: "04-comportamento/comunicacao-cancelamento-lista-espera.md" },
  { id: "atividades", grupo: "Comportamento", titulo: "Atividades - agendar consulta", en: "Activities - schedule appointment", arquivo: "04-comportamento/atividades-agendamento.md" },
  { id: "pacotes", grupo: "Arquitetura", titulo: "Pacotes", en: "Packages", arquivo: "05-arquitetura/pacotes.md" },
  { id: "componentes", grupo: "Arquitetura", titulo: "Componentes", en: "Components", arquivo: "05-arquitetura/componentes.md" },
  { id: "implantacao", grupo: "Arquitetura", titulo: "Implantação", en: "Deployment", arquivo: "05-arquitetura/implantacao.md" },
  { id: "der", grupo: "Persistência", titulo: "DER lógico", en: "Logical ERD", arquivo: "06-persistencia/der-logico.md" },
];

// Documentos de apoio: exibidos como texto (tabelas e blocos Mermaid são renderizados).
const UCS = [
  "UC-01-autenticar-usuario", "UC-02-alterar-senha", "UC-03-gerenciar-usuarios",
  "UC-04-gerenciar-perfis-e-permissoes", "UC-05-consultar-auditoria", "UC-06-gerenciar-psicologos-e-areas",
  "UC-07-gerenciar-perfil-profissional", "UC-08-gerenciar-pacientes", "UC-09-vincular-paciente-psicologo",
  "UC-10-definir-disponibilidade", "UC-11-agendar-consulta", "UC-12-confirmar-agendamento",
  "UC-13-cancelar-agendamento", "UC-14-consultar-agenda", "UC-15-registrar-atendimento",
  "UC-16-consultar-historico-atendimentos", "UC-17-consultar-informacoes-proprias",
  "UC-18-gerenciar-lista-de-espera", "UC-19-enviar-notificacao", "UC-20-registrar-auditoria",
  "UC-21-verificar-disponibilidade-conflitos",
].map((n) => `02-casos-de-uso/especificacoes/${n}.md`);

const DOCUMENTOS = [
  { id: "catalogo", grupo: "Documentos", titulo: "Catálogo de elementos", en: "Element catalog", arquivos: ["00-catalogo/catalogo.md"] },
  { id: "especificacoes", grupo: "Casos de uso", titulo: "Especificações (UC-01 a UC-21)", en: "Specifications (UC-01 to UC-21)", arquivos: UCS, indiceUC: true },
  { id: "modelo-relacional", grupo: "Documentos", titulo: "Modelo relacional", en: "Relational model", arquivos: ["06-persistencia/modelo-relacional.md"] },
  { id: "mapeamento", grupo: "Documentos", titulo: "Mapeamento classe ↔ tabela", en: "Class ↔ table mapping", arquivos: ["06-persistencia/mapeamento-classe-tabela.md"] },
  { id: "dicionario", grupo: "Documentos", titulo: "Dicionário de dados", en: "Data dictionary", arquivos: ["06-persistencia/dicionario-de-dados.md"] },
  { id: "schema", grupo: "Documentos", titulo: "DDL MySQL 8 (schema.sql)", en: "MySQL 8 DDL (schema.sql)", arquivos: ["06-persistencia/schema.sql"] },
  { id: "rastreabilidade", grupo: "Documentos", titulo: "Matriz de rastreabilidade", en: "Traceability matrix", arquivos: ["08-rastreabilidade/matriz-rastreabilidade.md"] },
  { id: "iso-15504", grupo: "Qualidade", titulo: "ISO/IEC 15504 - processos", en: "ISO/IEC 15504 - processes", arquivos: ["docs/ISO-15504.md"] },
  { id: "iso-25010", grupo: "Qualidade", titulo: "ISO/IEC 25010 - produto", en: "ISO/IEC 25010 - product", arquivos: ["docs/ISO-25010.md"] },
  { id: "contribuicoes", grupo: "Qualidade", titulo: "Como contribuir", en: "How to contribute", arquivos: ["docs/CONTRIBUICOES.md"] },
];

// Cada especificação também tem página própria: #uc-01 ... #uc-21
const PAGINAS_UC = UCS.map((arquivo) => ({ id: arquivo.match(/UC-(\d+)/)[0].toLowerCase(), arquivo }));

// Pastas do repositório (mesma descrição do README), usadas na página inicial.
const PASTAS = {
  "00-catalogo": ["Catálogo de atores, casos de uso, classes, serviços e tabelas", "Catalog of actors, use cases, classes, services and tables"],
  "01-requisitos": ["Diagrama de contexto", "Context diagram"],
  "02-casos-de-uso": ["Diagrama de casos de uso e especificações UC-01 a UC-21", "Use case diagram and specifications UC-01 to UC-21"],
  "03-estrutura": ["Classes de domínio, objetos e máquinas de estados", "Domain classes, objects and state machines"],
  "04-comportamento": ["Diagramas de sequência, comunicação e atividades", "Sequence, communication and activity diagrams"],
  "05-arquitetura": ["Pacotes, componentes e implantação", "Packages, components and deployment"],
  "06-persistencia": ["DER, modelo relacional, mapeamento, dicionário de dados e DDL MySQL 8", "ERD, relational model, mapping, data dictionary and MySQL 8 DDL"],
  "08-rastreabilidade": ["Matriz de rastreabilidade", "Traceability matrix"],
  "docs": ["Qualidade (ISO/IEC 15504 e 25010) e guia de contribuição", "Quality (ISO/IEC 15504 and 25010) and contribution guide"],
};

const PAGINAS = [...DIAGRAMAS, ...DOCUMENTOS];

// Relatório do que cada membro fez (fica no fim do menu lateral).
const EQUIPE = { id: "equipe", titulo: "Relatório da equipe", en: "Team report", arquivos: ["docs/relatorio-equipe.md"], equipe: true };
const VIDEO = "midia/Psicodata-UNIJORGE-pitch.mp4";

// Seções de texto exibidas abaixo do diagrama (títulos iguais aos dos .md)
const SECOES = ["Objetivo", "Como ler o diagrama", "Relação com o sistema", "Decisões e justificativas"];
const PENDENTE = "A fazer...";

// ---------- Idioma da interface ----------

const TEXTOS = {
  pt: {
    visaoGeral: "Visão geral", inicio: "Início", pitch: "Pitch em vídeo", equipe: "Equipe",
    slogan: "Plataforma para psicólogos",
    resumo: (d, n) => `Modelagem Orientada a Objetos · AV3 · ${d} diagramas e ${n} documentos de apoio`,
    intro: `A <strong>Psicodata</strong> é a plataforma modelada nesta atividade acadêmica: ela centraliza o gerenciamento
      de psicólogos, pacientes, usuários, agendamentos e atendimentos. Os diagramas abaixo foram feitos em Mermaid e
      todos os dados de exemplo são fictícios.`,
    pitchTitulo: "Pitch da Psicodata",
    pitchDesc: "Apresentação da Psicodata, a plataforma para psicólogos modelada nesta atividade.",
    semVideo: "Seu navegador não reproduz vídeos MP4.", baixarVideo: "Baixe o vídeo",
    documento: "Documento", diagrama: "Diagrama",
    carregando: "Carregando…", carregandoDiagrama: "Carregando diagrama…", renderizando: "Renderizando…",
    diminuir: "Diminuir", aumentar: "Aumentar", ajustar: "Ajustar",
    fonte: "Fonte",
    erroLeitura: (a) => `Não foi possível ler <code>${a}</code>. Abra o site por um servidor (GitHub Pages ou Live Server), não direto pelo arquivo.`,
    erroDiagrama: "Erro ao renderizar o diagrama",
    pendente: "Descrição em elaboração pela equipe.", emElaboracao: "em elaboração",
    situacao: { completa: "Completa", parcial: "Parcial", pendente: "Em elaboração" },
    ucTitulo: "Especificações de casos de uso",
    ucResumo: (t, c, p, e) => `${t} casos de uso · ${c} completos · ${p} parciais · ${e} em elaboração · veja também o`,
    ucDiagrama: "diagrama de casos de uso",
    especificacoes: "Especificações", outrasUC: "Outras especificações",
    avisoIdioma: "",
    tituloSite: "Psicodata - Plataforma para Psicólogos",
  },
  en: {
    visaoGeral: "Overview", inicio: "Home", pitch: "Video pitch", equipe: "Team",
    slogan: "Platform for psychologists",
    resumo: (d, n) => `Object-Oriented Modeling · AV3 · ${d} diagrams and ${n} supporting documents`,
    intro: `<strong>Psicodata</strong> is the platform modeled in this academic assignment: it centralizes the management
      of psychologists, patients, users, appointments and sessions. The diagrams below were made in Mermaid and all
      sample data is fictitious.`,
    pitchTitulo: "Psicodata pitch",
    pitchDesc: "Presentation of Psicodata, the platform for psychologists modeled in this assignment.",
    semVideo: "Your browser cannot play MP4 videos.", baixarVideo: "Download the video",
    documento: "Document", diagrama: "Diagram",
    carregando: "Loading…", carregandoDiagrama: "Loading diagram…", renderizando: "Rendering…",
    diminuir: "Zoom out", aumentar: "Zoom in", ajustar: "Fit",
    fonte: "Source",
    erroLeitura: (a) => `Could not read <code>${a}</code>. Open the site through a server (GitHub Pages or Live Server), not directly from the file.`,
    erroDiagrama: "Error rendering the diagram",
    pendente: "Description being written by the team.", emElaboracao: "in progress",
    situacao: { completa: "Complete", parcial: "Partial", pendente: "In progress" },
    ucTitulo: "Use case specifications",
    ucResumo: (t, c, p, e) => `${t} use cases · ${c} complete · ${p} partial · ${e} in progress · see also the`,
    ucDiagrama: "use case diagram",
    especificacoes: "Specifications", outrasUC: "Other specifications",
    avisoIdioma: "The content of this page was written by the team in Portuguese. To read it in English, use your browser's translation (right-click → Translate to English).",
    tituloSite: "Psicodata - Platform for Psychologists",
  },
};

// Títulos fixos que vêm dos .md (seções e campos padrão) traduzidos só na exibição.
const TERMOS_EN = {
  "Requisitos": "Requirements", "Casos de uso": "Use cases", "Estrutura": "Structure", "Comportamento": "Behavior",
  "Arquitetura": "Architecture", "Persistência": "Persistence", "Documentos": "Documents", "Qualidade": "Quality",
  "Diagrama": "Diagram", "Objetivo": "Objective", "Como ler o diagrama": "How to read the diagram",
  "Relação com o sistema": "Relation to the system", "Decisões e justificativas": "Decisions and rationale",
  "Pré-condições": "Preconditions", "Pós-condições": "Postconditions", "Fluxo principal": "Main flow",
  "Fluxos alternativos": "Alternative flows", "Fluxos de exceção": "Exception flows",
  "Diagramas relacionados": "Related diagrams", "Classes envolvidas": "Classes involved",
  "ID": "ID", "Módulo": "Module", "Ator principal": "Primary actor", "Atores secundários": "Secondary actors",
  "Prioridade": "Priority", "Responsável": "Owner", "Requisitos rastreados (RF/RN)": "Traced requirements (FR/BR)",
};

function idiomaSalvo() {
  try {
    return localStorage.getItem("idioma") === "en" ? "en" : "pt";
  } catch (e) {
    return "pt";
  }
}

let idioma = idiomaSalvo();
const t = (chave) => TEXTOS[idioma][chave];
const termo = (pt) => (idioma === "en" && TERMOS_EN[pt]) || pt;
const tituloDe = (d) => (idioma === "en" && d.en) || d.titulo;

function aplicarIdiomaEstatico() {
  document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
  const en = idioma === "en";
  document.querySelectorAll("[data-pt]").forEach((el) => {
    el.textContent = en ? el.dataset.en : el.dataset.pt;
  });
  document.querySelectorAll("[data-pt-label]").forEach((el) => {
    el.setAttribute("aria-label", en ? el.dataset.enLabel : el.dataset.ptLabel);
  });
  document.querySelectorAll("[data-pt-href]").forEach((el) => {
    el.href = en ? el.dataset.enHref : el.dataset.ptHref;
  });
  document.querySelector('meta[name="description"]').content = en
    ? "Psicodata: object-oriented modeling of a platform for psychologists - diagrams, documents and video pitch (academic assignment AV3)."
    : "Psicodata: modelagem orientada a objetos de uma plataforma para psicólogos - diagramas, documentos e pitch em vídeo (atividade acadêmica AV3).";
  const btn = document.getElementById("idioma-btn");
  btn.textContent = idioma === "en" ? "PT" : "EN";
  btn.setAttribute("aria-label", idioma === "en" ? "Mudar para português" : "Switch to English");
  btn.setAttribute("lang", idioma === "en" ? "pt-BR" : "en");
}

function trocarIdioma() {
  idioma = idioma === "en" ? "pt" : "en";
  try {
    localStorage.setItem("idioma", idioma);
  } catch (e) {
    // sem armazenamento: a troca vale só nesta visita
  }
  aplicarIdiomaEstatico();
  rotear();
}

function avisoConteudo() {
  return idioma === "en" ? `<p class="aviso-idioma" lang="en">${t("avisoIdioma")}</p>` : "";
}

// Marca o que veio dos .md como português, para o tradutor do navegador (Chrome, Edge...)
// traduzir esse texto, e protege da tradução o que não deve mudar: diagramas, código e caminhos.
function marcarConteudo() {
  conteudo.querySelectorAll(".doc, .md-pt, .ficha dd, .grade-uc strong, .grade-uc small, .uc-meta")
    .forEach((el) => el.setAttribute("lang", "pt-BR"));
  conteudo.querySelectorAll(".diagrama, pre, code, .notacao a")
    .forEach((el) => el.setAttribute("translate", "no"));
}

// ---------- Páginas ----------

mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "default", maxTextSize: 200000 });

const nav = document.getElementById("nav");
const conteudo = document.getElementById("conteudo");
const menuBtn = document.getElementById("menu-btn");
let renderizacoes = 0;

function grupos() {
  const m = new Map();
  for (const d of PAGINAS) {
    if (!m.has(d.grupo)) m.set(d.grupo, []);
    m.get(d.grupo).push(d);
  }
  return m;
}

function esc(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function pendente() {
  return `<p class="pendente">${t("pendente")}</p>`;
}

function markdown(texto) {
  texto = texto
    .replace(/^[ \t]*[•●▪◦][ \t]*/gm, "- ") // listas coladas do Word ("•<tab>texto")
    .replace(/^A fazer\.\.\.[ \t]*$/gm, pendente())
    .replace(/\| *A fazer\.\.\. *\|/g, `| _${t("emElaboracao")}_ |`);
  return DOMPurify.sanitize(marked.parse(texto));
}

function fonte(arquivo) {
  return `<p class="notacao">${t("fonte")}: <a href="${esc(arquivo)}">${esc(arquivo)}</a></p>`;
}

function montarNav(atual) {
  const marcar = (id) => (id === atual ? 'aria-current="page"' : "");
  let html = `<h2>${t("visaoGeral")}</h2><a href="#" ${marcar(null)}>${t("inicio")}</a><a href="#pitch" ${marcar("pitch")}>${t("pitch")}</a>`;
  for (const [grupo, itens] of grupos()) {
    html += `<h2>${esc(termo(grupo))}</h2>`;
    for (const d of itens) {
      html += `<a href="#${d.id}" ${marcar(d.id)}>${esc(tituloDe(d))}</a>`;
    }
  }
  html += `<h2>${t("equipe")}</h2><a href="#${EQUIPE.id}" ${marcar(EQUIPE.id)}>${esc(tituloDe(EQUIPE))}</a>`;
  nav.innerHTML = html;
}

function cartaoVideo() {
  return `
    <section class="cartao video-cartao">
      <h2>${t("pitchTitulo")}</h2>
      <video controls preload="metadata" playsinline src="${VIDEO}">
        ${t("semVideo")} <a href="${VIDEO}">${t("baixarVideo")}</a>.
      </video>
    </section>`;
}

function paginaPitch() {
  conteudo.innerHTML = `<h1>${t("pitch")}</h1>
    <p class="notacao">${t("pitchDesc")}</p>
    <div class="intro">${cartaoVideo()}</div>`;
}

function paginaInicial() {
  let html = `
    <section class="intro">
      <h1 class="titulo-marca" translate="no">Psico<span>data</span></h1>
      <p class="slogan">${t("slogan")}</p>
      <p class="notacao">${t("resumo")(DIAGRAMAS.length, DOCUMENTOS.length)}</p>
      <div class="cartao">
        <p>${t("intro")}</p>
        <ul class="equipe">
          <li>Natan Leal</li><li>Edson Damasio</li><li>Mateus Fiuza</li><li>Davi Luis</li>
        </ul>
      </div>
      ${cartaoVideo()}
    </section>`;
  const porPasta = new Map(Object.keys(PASTAS).map((p) => [p, []]));
  for (const d of PAGINAS) porPasta.get((d.arquivo || d.arquivos[0]).split("/")[0]).push(d);
  for (const [pasta, itens] of porPasta) {
    const desc = PASTAS[pasta][idioma === "en" ? 1 : 0];
    html += `<h2 class="grupo-titulo">${esc(pasta)}</h2><p class="pasta-desc">${esc(desc)}</p><div class="grade">`;
    for (const d of itens) {
      html += `<a href="#${d.id}"><small>${d.arquivos ? t("documento") : t("diagrama")}</small>${esc(tituloDe(d))}</a>`;
    }
    html += `</div>`;
  }
  conteudo.innerHTML = html;
}

function separarSecoes(md) {
  const secoes = {};
  const partes = md.split(/^## /m).slice(1);
  for (const parte of partes) {
    const quebra = parte.indexOf("\n");
    const titulo = parte.slice(0, quebra).trim();
    secoes[titulo] = parte.slice(quebra + 1).trim();
  }
  return secoes;
}

function textoSecao(titulo, corpo) {
  if (!corpo || corpo === PENDENTE) return pendente();
  if (titulo === "Relação com o sistema") {
    corpo = corpo.replaceAll(PENDENTE, `_${t("pendente")}_`);
  }
  return markdown(corpo);
}

async function lerArquivo(arquivo) {
  const resp = await fetch(arquivo, { cache: "no-cache" });
  if (!resp.ok) throw new Error(resp.status);
  let texto = (await resp.text()).replace(/\r\n/g, "\n");
  if (arquivo.endsWith(".sql")) texto = "```sql\n" + texto + "\n```";
  return texto;
}

function erroLeitura(titulo, arquivo) {
  conteudo.innerHTML = `<h1>${esc(titulo)}</h1><p class="erro">${t("erroLeitura")(esc(arquivo))}</p>`;
}

function erroDiagrama(e) {
  return `<p class="erro">${t("erroDiagrama")}: ${esc(String(e.message || e))}</p>`;
}

async function paginaDiagrama(d) {
  conteudo.innerHTML = `<h1>${esc(tituloDe(d))}</h1><p class="carregando">${t("carregandoDiagrama")}</p>`;
  let md;
  try {
    md = await lerArquivo(d.arquivo);
  } catch (e) {
    erroLeitura(tituloDe(d), d.arquivo);
    return;
  }

  // Em inglês o título vem da interface; em português, do próprio .md.
  const titulo = idioma === "en" ? d.en : (md.match(/^# (.+)$/m) || [, d.titulo])[1];
  const notacao = (md.match(/^Notação: (.+)$/m) || [, ""])[1];
  const codigo = (md.match(/```mermaid\n([\s\S]*?)\n```/) || [, ""])[1];
  const secoes = separarSecoes(md);

  let html = `<h1>${esc(titulo)}</h1><p class="notacao md-pt">${esc(notacao)}</p>${avisoConteudo()}
    <section class="cartao">
      <div class="diagrama-barra">
        <h2>${termo("Diagrama")}</h2>
        <div class="zoom" role="group" aria-label="Zoom">
          <button type="button" data-zoom="-1" aria-label="${t("diminuir")}">−</button>
          <span id="zoom-valor">100%</span>
          <button type="button" data-zoom="1" aria-label="${t("aumentar")}">+</button>
          <button type="button" data-zoom="0">${t("ajustar")}</button>
        </div>
      </div>
      <div class="diagrama" id="diagrama"><p class="carregando">${t("renderizando")}</p></div>
    </section>`;
  for (const s of SECOES) {
    html += `<section class="cartao doc"><h2>${esc(termo(s))}</h2>${textoSecao(s, secoes[s])}</section>`;
  }
  // Seções a mais que a equipe incluir no .md também aparecem.
  for (const [s, corpo] of Object.entries(secoes)) {
    if (s === "Diagrama" || SECOES.includes(s) || !corpo) continue;
    html += `<section class="cartao doc"><h2>${esc(termo(s))}</h2>${markdown(corpo)}</section>`;
  }
  html += fonte(d.arquivo);
  conteudo.innerHTML = html;
  conteudo.querySelectorAll(".doc").forEach((el) => ajustarLinks(el, d.arquivo));
  marcarConteudo();

  const alvo = document.getElementById("diagrama");
  try {
    const { svg } = await mermaid.render(`mmd-${++renderizacoes}`, codigo);
    alvo.innerHTML = svg;
    prepararZoom(alvo.querySelector("svg"));
  } catch (e) {
    alvo.innerHTML = erroDiagrama(e);
  }
}

// Links relativos dos .md: se apontam para uma página do site viram rota (#id); senão, abrem o arquivo.
function ajustarLinks(raiz, arquivoBase) {
  const base = new URL(arquivoBase, location.href);
  raiz.querySelectorAll("a[href]").forEach((a) => {
    const href = a.getAttribute("href");
    if (/^([a-z]+:|#)/i.test(href)) return;
    const alvo = new URL(href, base);
    const caminho = decodeURIComponent(alvo.pathname);
    const pagina = [...PAGINAS_UC, ...PAGINAS, EQUIPE].find((p) => [p.arquivo, ...(p.arquivos || [])].some((f) => f && caminho.endsWith("/" + f)));
    a.setAttribute("href", pagina ? `#${pagina.id}` : alvo.href);
  });
}

async function renderizarMermaid(raiz) {
  for (const bloco of raiz.querySelectorAll("pre > code.language-mermaid")) {
    const caixa = document.createElement("div");
    caixa.className = "diagrama";
    try {
      const { svg } = await mermaid.render(`mmd-${++renderizacoes}`, bloco.textContent);
      caixa.innerHTML = svg;
    } catch (e) {
      caixa.innerHTML = erroDiagrama(e);
    }
    bloco.parentElement.replaceWith(caixa);
  }
}

// Lê o cabeçalho de uma especificação: título e a tabela "| Campo | Valor |".
function lerUC(md, arquivo) {
  const titulo = (md.match(/^# (.+)$/m) || [, arquivo])[1].trim();
  const [, codigo = "", nome = titulo] = titulo.match(/^(UC-\d+)\s*-\s*(.+)$/) || [];
  const campos = {};
  for (const linha of md.split("\n")) {
    const m = linha.match(/^\|\s*([^|]+?)\s*\|\s*([^|]*?)\s*\|\s*$/);
    if (m && m[1] !== "Campo" && !/^-+$/.test(m[1])) campos[m[1]] = m[2];
  }
  const secoes = separarSecoes(md);
  const textuais = ["Objetivo", "Pré-condições", "Pós-condições", "Fluxo principal", "Fluxos alternativos", "Fluxos de exceção"];
  const pendentes = textuais.filter((s) => !secoes[s] || secoes[s] === PENDENTE).length;
  const situacao = pendentes === textuais.length ? "pendente"
    : pendentes || Object.values(campos).includes(PENDENTE) ? "parcial" : "completa";
  return { titulo, codigo, nome, campos, secoes, situacao };
}

function selo(situacao) {
  return `<span class="selo selo-${situacao}">${t("situacao")[situacao]}</span>`;
}

async function paginaIndiceUC(d) {
  conteudo.innerHTML = `<h1>${esc(tituloDe(d))}</h1><p class="carregando">${t("carregando")}</p>`;
  let textos;
  try {
    textos = await Promise.all(d.arquivos.map(lerArquivo));
  } catch (e) {
    erroLeitura(tituloDe(d), d.arquivos[0]);
    return;
  }
  const ucs = textos.map((md, i) => ({ ...lerUC(md, d.arquivos[i]), id: PAGINAS_UC[i].id }));
  const contagem = (s) => ucs.filter((u) => u.situacao === s).length;
  let html = `<h1>${t("ucTitulo")}</h1>
    <p class="notacao">${t("ucResumo")(ucs.length, contagem("completa"), contagem("parcial"), contagem("pendente"))}
    <a href="#casos-de-uso">${t("ucDiagrama")}</a></p>${avisoConteudo()}
    <div class="grade grade-uc">`;
  for (const u of ucs) {
    html += `<a href="#${u.id}">
      <small>${esc(u.codigo)} · ${esc(u.campos["Módulo"] || "")}</small>
      <strong>${esc(u.nome)}</strong>
      <span class="uc-meta">${esc(u.campos["Ator principal"] || "")} · ${esc(u.campos["Prioridade"] || "")}</span>
      ${selo(u.situacao)}
    </a>`;
  }
  conteudo.innerHTML = html + "</div>";
  marcarConteudo();
}

async function paginaUC(p) {
  conteudo.innerHTML = `<p class="carregando">${t("carregando")}</p>`;
  let md;
  try {
    md = await lerArquivo(p.arquivo);
  } catch (e) {
    erroLeitura(p.id.toUpperCase(), p.arquivo);
    return;
  }
  const u = lerUC(md, p.arquivo);
  document.title = `${u.titulo} - Psicodata`;
  const i = PAGINAS_UC.indexOf(p);
  const ant = PAGINAS_UC[i - 1];
  const prox = PAGINAS_UC[i + 1];

  let html = `<p class="migalha"><a href="#especificacoes">${t("especificacoes")}</a> / ${esc(u.codigo)}</p>
    <h1 class="md-pt">${esc(u.titulo)}</h1><p class="notacao">${selo(u.situacao)}</p>${avisoConteudo()}
    <section class="cartao"><dl class="ficha">`;
  for (const [campo, valor] of Object.entries(u.campos)) {
    const v = valor === PENDENTE ? `<em class="texto-pendente">${t("emElaboracao")}</em>` : esc(valor);
    html += `<div><dt>${esc(termo(campo))}</dt><dd>${v}</dd></div>`;
  }
  html += `</dl></section>`;
  for (const [titulo, corpo] of Object.entries(u.secoes)) {
    html += `<section class="cartao doc"><h2>${esc(termo(titulo))}</h2>${corpo ? markdown(corpo) : pendente()}</section>`;
  }
  html += `<nav class="paginacao" aria-label="${t("outrasUC")}">
      ${ant ? `<a href="#${ant.id}">← ${ant.id.toUpperCase()}</a>` : "<span></span>"}
      ${prox ? `<a href="#${prox.id}">${prox.id.toUpperCase()} →</a>` : "<span></span>"}
    </nav>
    ${fonte(p.arquivo)}`;
  conteudo.innerHTML = html;
  conteudo.querySelectorAll(".doc").forEach((el) => ajustarLinks(el, p.arquivo));
  marcarConteudo();
}

async function paginaDocumento(d) {
  conteudo.innerHTML = `<h1>${esc(tituloDe(d))}</h1><p class="carregando">${t("carregando")}</p>`;
  let textos;
  try {
    textos = await Promise.all(d.arquivos.map(lerArquivo));
  } catch (e) {
    erroLeitura(tituloDe(d), d.arquivos[0]);
    return;
  }

  const md = textos[0];
  const tituloMd = md.match(/^# (.+)$/m);
  const titulo = idioma === "en" || !tituloMd ? tituloDe(d) : tituloMd[1];
  conteudo.innerHTML = `<h1>${esc(titulo)}</h1>${avisoConteudo()}
    <section class="cartao doc" data-arquivo="${esc(d.arquivos[0])}">${markdown(tituloMd ? md.replace(/^# .+$/m, "") : md)}</section>
    ${fonte(d.arquivos[0])}`;
  conteudo.querySelectorAll("[data-arquivo]").forEach((el) => ajustarLinks(el, el.dataset.arquivo));
  if (d.equipe) decorarEquipe();
  await renderizarMermaid(conteudo);
  marcarConteudo();
}

// No relatório da equipe, cada membro vira um cartão com a foto do perfil do GitHub
// e os links do GitHub abrem em nova aba.
function decorarEquipe() {
  const doc = conteudo.querySelector(".doc");
  doc.querySelectorAll('a[href^="https://github.com/"]').forEach((a) => {
    a.target = "_blank";
    a.rel = "noopener";
  });
  doc.querySelectorAll("h2").forEach((h2) => {
    const cartao = document.createElement("section");
    cartao.className = "membro";
    h2.before(cartao);
    let el = h2.nextElementSibling;
    cartao.append(h2);
    while (el && el.tagName !== "H2") {
      const prox = el.nextElementSibling;
      cartao.append(el);
      el = prox;
    }
    const perfil = cartao.querySelector('a[href^="https://github.com/"]');
    if (!perfil) return;
    const usuario = new URL(perfil.href).pathname.split("/")[1];
    const topo = document.createElement("div");
    topo.className = "membro-topo";
    topo.innerHTML = `<img src="https://github.com/${encodeURIComponent(usuario)}.png?size=96" alt="" width="48" height="48" loading="lazy">`;
    topo.append(h2);
    cartao.prepend(topo);
    perfil.closest("p")?.classList.add("membro-github");
  });
}

function prepararZoom(svg) {
  if (!svg) return;
  const vb = svg.viewBox.baseVal;
  const larguraNatural = vb && vb.width ? vb.width : svg.getBoundingClientRect().width;
  const caixa = document.getElementById("diagrama");
  const valor = document.getElementById("zoom-valor");
  const ajustar = () => Math.min(1, (caixa.clientWidth - 32) / larguraNatural);
  // Abre cabendo na largura, mas nunca menor que 60% para o texto continuar legível (o resto rola).
  let escala = Math.max(ajustar(), Math.min(1, 0.6));
  const aplicar = () => {
    svg.style.maxWidth = "none";
    svg.style.width = `${Math.round(larguraNatural * escala)}px`;
    valor.textContent = `${Math.round(escala * 100)}%`;
  };
  aplicar();
  document.querySelectorAll("[data-zoom]").forEach((b) => {
    b.addEventListener("click", () => {
      const passo = Number(b.dataset.zoom);
      escala = passo === 0 ? ajustar() : Math.min(4, Math.max(0.2, escala * (passo > 0 ? 1.25 : 0.8)));
      aplicar();
    });
  });
}

async function rotear() {
  const id = location.hash.slice(1);
  const d = [...PAGINAS, EQUIPE].find((x) => x.id === id);
  const uc = PAGINAS_UC.find((x) => x.id === id);
  montarNav(d ? d.id : uc ? "especificacoes" : id === "pitch" ? "pitch" : null);
  nav.classList.remove("aberta");
  menuBtn.setAttribute("aria-expanded", "false");
  if (d) {
    document.title = `${tituloDe(d)} - Psicodata`;
    await (d.indiceUC ? paginaIndiceUC(d) : d.arquivos ? paginaDocumento(d) : paginaDiagrama(d));
  } else if (uc) {
    await paginaUC(uc);
  } else if (id === "pitch") {
    document.title = `${t("pitch")} - Psicodata`;
    paginaPitch();
  } else {
    document.title = t("tituloSite");
    paginaInicial();
  }
  window.scrollTo(0, 0);
}

menuBtn.addEventListener("click", () => {
  const aberta = nav.classList.toggle("aberta");
  menuBtn.setAttribute("aria-expanded", String(aberta));
});
document.getElementById("idioma-btn").addEventListener("click", trocarIdioma);
window.addEventListener("hashchange", rotear);
aplicarIdiomaEstatico();
rotear();
