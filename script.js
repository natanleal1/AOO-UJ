// Site da Psicodata: lê os .md do próprio repositório, então qualquer texto
// que a equipe escrever nas seções dos diagramas aparece aqui automaticamente.
import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs";

const DIAGRAMAS = [
  { id: "contexto", grupo: "Requisitos", titulo: "Diagrama de contexto", arquivo: "01-requisitos/diagrama-contexto.md" },
  { id: "casos-de-uso", grupo: "Casos de uso", titulo: "Diagrama de casos de uso", arquivo: "02-casos-de-uso/diagrama-casos-de-uso.md" },
  { id: "classes", grupo: "Estrutura", titulo: "Classes de domínio", arquivo: "03-estrutura/classes-dominio.md" },
  { id: "objetos", grupo: "Estrutura", titulo: "Objetos - agendamento confirmado", arquivo: "03-estrutura/diagrama-objetos.md" },
  { id: "estados-agendamento", grupo: "Estrutura", titulo: "Estados - Agendamento", arquivo: "03-estrutura/estados-agendamento.md" },
  { id: "estados-usuario", grupo: "Estrutura", titulo: "Estados - Usuario", arquivo: "03-estrutura/estados-usuario.md" },
  { id: "sequencia-uc01", grupo: "Comportamento", titulo: "Sequência - UC-01 Autenticar", arquivo: "04-comportamento/sequencia-UC-01-autenticar.md" },
  { id: "sequencia-uc04", grupo: "Comportamento", titulo: "Sequência - UC-04 Permissões", arquivo: "04-comportamento/sequencia-UC-04-gerenciar-permissoes.md" },
  { id: "sequencia-uc11", grupo: "Comportamento", titulo: "Sequência - UC-11 Agendar", arquivo: "04-comportamento/sequencia-UC-11-agendar-consulta.md" },
  { id: "sequencia-uc13", grupo: "Comportamento", titulo: "Sequência - UC-13 Cancelar", arquivo: "04-comportamento/sequencia-UC-13-cancelar-e-notificar.md" },
  { id: "comunicacao", grupo: "Comportamento", titulo: "Comunicação - cancelamento", arquivo: "04-comportamento/comunicacao-cancelamento-lista-espera.md" },
  { id: "atividades", grupo: "Comportamento", titulo: "Atividades - agendar consulta", arquivo: "04-comportamento/atividades-agendamento.md" },
  { id: "pacotes", grupo: "Arquitetura", titulo: "Pacotes", arquivo: "05-arquitetura/pacotes.md" },
  { id: "componentes", grupo: "Arquitetura", titulo: "Componentes", arquivo: "05-arquitetura/componentes.md" },
  { id: "implantacao", grupo: "Arquitetura", titulo: "Implantação", arquivo: "05-arquitetura/implantacao.md" },
  { id: "der", grupo: "Persistência", titulo: "DER lógico", arquivo: "06-persistencia/der-logico.md" },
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
  { id: "catalogo", grupo: "Documentos", titulo: "Catálogo de elementos", arquivos: ["00-catalogo/catalogo.md"] },
  { id: "especificacoes", grupo: "Casos de uso", titulo: "Especificações (UC-01 a UC-21)", arquivos: UCS, indiceUC: true },
  { id: "modelo-relacional", grupo: "Documentos", titulo: "Modelo relacional", arquivos: ["06-persistencia/modelo-relacional.md"] },
  { id: "mapeamento", grupo: "Documentos", titulo: "Mapeamento classe ↔ tabela", arquivos: ["06-persistencia/mapeamento-classe-tabela.md"] },
  { id: "dicionario", grupo: "Documentos", titulo: "Dicionário de dados", arquivos: ["06-persistencia/dicionario-de-dados.md"] },
  { id: "schema", grupo: "Documentos", titulo: "DDL MySQL 8 (schema.sql)", arquivos: ["06-persistencia/schema.sql"] },
  { id: "rastreabilidade", grupo: "Documentos", titulo: "Matriz de rastreabilidade", arquivos: ["08-rastreabilidade/matriz-rastreabilidade.md"] },
];

// Cada especificação também tem página própria: #uc-01 ... #uc-21
const PAGINAS_UC = UCS.map((arquivo) => ({ id: arquivo.match(/UC-(\d+)/)[0].toLowerCase(), arquivo }));

// Pastas do repositório (mesma descrição do README), usadas na página inicial.
const PASTAS = {
  "00-catalogo": "Catálogo de atores, casos de uso, classes, serviços e tabelas",
  "01-requisitos": "Diagrama de contexto",
  "02-casos-de-uso": "Diagrama de casos de uso e especificações UC-01 a UC-21",
  "03-estrutura": "Classes de domínio, objetos e máquinas de estados",
  "04-comportamento": "Diagramas de sequência, comunicação e atividades",
  "05-arquitetura": "Pacotes, componentes e implantação",
  "06-persistencia": "DER, modelo relacional, mapeamento, dicionário de dados e DDL MySQL 8",
  "08-rastreabilidade": "Matriz de rastreabilidade",
};

const PAGINAS = [...DIAGRAMAS, ...DOCUMENTOS];

// Relatório do que cada membro fez (fica no fim do menu lateral).
const EQUIPE = { id: "equipe", titulo: "Relatório da equipe", arquivos: ["docs/relatorio-equipe.md"], equipe: true };
const VIDEO = "midia/Psicodata-UNIJORGE-pitch.mp4";

// Seções de texto exibidas abaixo do diagrama (títulos iguais aos dos .md)
const SECOES = ["Objetivo", "Como ler o diagrama", "Relação com o sistema", "Decisões e justificativas"];
const PENDENTE = "A fazer...";
const AVISO_PENDENTE = "Descrição em elaboração pela equipe.";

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

function markdown(texto) {
  texto = texto
    .replace(/^[ \t]*[•●▪◦][ \t]*/gm, "- ") // listas coladas do Word ("•<tab>texto")
    .replace(/^A fazer\.\.\.[ \t]*$/gm, `<p class="pendente">${AVISO_PENDENTE}</p>`)
    .replace(/\| *A fazer\.\.\. *\|/g, "| _em elaboração_ |");
  return DOMPurify.sanitize(marked.parse(texto));
}

function montarNav(atual) {
  const marcar = (id) => (id === atual ? 'aria-current="page"' : "");
  let html = `<h2>Visão geral</h2><a href="#" ${marcar(null)}>Início</a><a href="#pitch" ${marcar("pitch")}>Pitch em vídeo</a>`;
  for (const [grupo, itens] of grupos()) {
    html += `<h2>${esc(grupo)}</h2>`;
    for (const d of itens) {
      html += `<a href="#${d.id}" ${marcar(d.id)}>${esc(d.titulo)}</a>`;
    }
  }
  html += `<h2>Equipe</h2><a href="#${EQUIPE.id}" ${marcar(EQUIPE.id)}>${esc(EQUIPE.titulo)}</a>`;
  nav.innerHTML = html;
}

function cartaoVideo() {
  return `
    <section class="cartao video-cartao">
      <h2>Pitch da Psicodata</h2>
      <video controls preload="metadata" playsinline src="${VIDEO}">
        Seu navegador não reproduz vídeos MP4. <a href="${VIDEO}">Baixe o vídeo</a>.
      </video>
    </section>`;
}

function paginaPitch() {
  conteudo.innerHTML = `<h1>Pitch em vídeo</h1>
    <p class="notacao">Apresentação da Psicodata, a plataforma para psicólogos modelada nesta atividade.</p>
    <div class="intro">${cartaoVideo()}</div>`;
}

function paginaInicial() {
  let html = `
    <section class="intro">
      <h1 class="titulo-marca">Psico<span>data</span></h1>
      <p class="slogan">Plataforma para psicólogos</p>
      <p class="notacao">Modelagem Orientada a Objetos · AV3 · ${DIAGRAMAS.length} diagramas e ${DOCUMENTOS.length} documentos de apoio</p>
      <div class="cartao">
        <p>A <strong>Psicodata</strong> é a plataforma modelada nesta atividade acadêmica: ela centraliza o gerenciamento
        de psicólogos, pacientes, usuários, agendamentos e atendimentos. Os diagramas abaixo foram feitos em Mermaid e
        todos os dados de exemplo são fictícios.</p>
        <ul class="equipe">
          <li>Natan Leal</li><li>Edson Damasio</li><li>Mateus Fiuza</li><li>Davi Luis</li>
        </ul>
      </div>
      ${cartaoVideo()}
    </section>`;
  const porPasta = new Map(Object.keys(PASTAS).map((p) => [p, []]));
  for (const d of PAGINAS) porPasta.get((d.arquivo || d.arquivos[0]).split("/")[0]).push(d);
  for (const [pasta, itens] of porPasta) {
    html += `<h2 class="grupo-titulo">${esc(pasta)}</h2><p class="pasta-desc">${esc(PASTAS[pasta])}</p><div class="grade">`;
    for (const d of itens) {
      html += `<a href="#${d.id}"><small>${d.arquivos ? "Documento" : "Diagrama"}</small>${esc(d.titulo)}</a>`;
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
  if (!corpo || corpo === PENDENTE) {
    return `<p class="pendente">${AVISO_PENDENTE}</p>`;
  }
  if (titulo === "Relação com o sistema") {
    corpo = corpo.replaceAll(PENDENTE, `_${AVISO_PENDENTE}_`);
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
  conteudo.innerHTML = `<h1>${esc(titulo)}</h1>
    <p class="erro">Não foi possível ler <code>${esc(arquivo)}</code>. Abra o site por um servidor
    (GitHub Pages ou Live Server), não direto pelo arquivo.</p>`;
}

async function paginaDiagrama(d) {
  conteudo.innerHTML = `<h1>${esc(d.titulo)}</h1><p class="carregando">Carregando diagrama…</p>`;
  let md;
  try {
    md = await lerArquivo(d.arquivo);
  } catch (e) {
    erroLeitura(d.titulo, d.arquivo);
    return;
  }

  const titulo = (md.match(/^# (.+)$/m) || [, d.titulo])[1];
  const notacao = (md.match(/^Notação: (.+)$/m) || [, ""])[1];
  const codigo = (md.match(/```mermaid\n([\s\S]*?)\n```/) || [, ""])[1];
  const secoes = separarSecoes(md);

  let html = `<h1>${esc(titulo)}</h1><p class="notacao">${esc(notacao)}</p>
    <section class="cartao">
      <div class="diagrama-barra">
        <h2>Diagrama</h2>
        <div class="zoom" role="group" aria-label="Zoom">
          <button type="button" data-zoom="-1" aria-label="Diminuir">−</button>
          <span id="zoom-valor">100%</span>
          <button type="button" data-zoom="1" aria-label="Aumentar">+</button>
          <button type="button" data-zoom="0">Ajustar</button>
        </div>
      </div>
      <div class="diagrama" id="diagrama"><p class="carregando">Renderizando…</p></div>
    </section>`;
  for (const s of SECOES) {
    html += `<section class="cartao doc">${"<h2>" + esc(s) + "</h2>"}${textoSecao(s, secoes[s])}</section>`;
  }
  // Seções a mais que a equipe incluir no .md também aparecem.
  for (const [s, corpo] of Object.entries(secoes)) {
    if (s === "Diagrama" || SECOES.includes(s) || !corpo) continue;
    html += `<section class="cartao doc"><h2>${esc(s)}</h2>${markdown(corpo)}</section>`;
  }
  html += `<p class="notacao">Fonte: <a href="${esc(d.arquivo)}">${esc(d.arquivo)}</a></p>`;
  conteudo.innerHTML = html;
  conteudo.querySelectorAll(".doc").forEach((el) => ajustarLinks(el, d.arquivo));

  const alvo = document.getElementById("diagrama");
  try {
    const { svg } = await mermaid.render(`mmd-${++renderizacoes}`, codigo);
    alvo.innerHTML = svg;
    prepararZoom(alvo.querySelector("svg"));
  } catch (e) {
    alvo.innerHTML = `<p class="erro">Erro ao renderizar o diagrama: ${esc(String(e.message || e))}</p>`;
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
    const pagina = [...PAGINAS_UC, ...PAGINAS].find((p) => [p.arquivo, ...(p.arquivos || [])].some((f) => f && caminho.endsWith("/" + f)));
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
      caixa.innerHTML = `<p class="erro">Erro ao renderizar o diagrama: ${esc(String(e.message || e))}</p>`;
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
  const pendentes = textuais.filter((t) => !secoes[t] || secoes[t] === PENDENTE).length;
  const situacao = pendentes === textuais.length ? "pendente"
    : pendentes || Object.values(campos).includes(PENDENTE) ? "parcial" : "completa";
  return { titulo, codigo, nome, campos, secoes, situacao };
}

const ROTULO_SITUACAO = { completa: "Completa", parcial: "Parcial", pendente: "Em elaboração" };

function selo(situacao) {
  return `<span class="selo selo-${situacao}">${ROTULO_SITUACAO[situacao]}</span>`;
}

async function paginaIndiceUC(d) {
  conteudo.innerHTML = `<h1>${esc(d.titulo)}</h1><p class="carregando">Carregando…</p>`;
  let textos;
  try {
    textos = await Promise.all(d.arquivos.map(lerArquivo));
  } catch (e) {
    erroLeitura(d.titulo, d.arquivos[0]);
    return;
  }
  const ucs = textos.map((md, i) => ({ ...lerUC(md, d.arquivos[i]), id: PAGINAS_UC[i].id }));
  const contagem = (s) => ucs.filter((u) => u.situacao === s).length;
  let html = `<h1>Especificações de casos de uso</h1>
    <p class="notacao">${ucs.length} casos de uso · ${contagem("completa")} completos · ${contagem("parcial")} parciais ·
    ${contagem("pendente")} em elaboração · veja também o <a href="#casos-de-uso">diagrama de casos de uso</a></p>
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
}

async function paginaUC(p) {
  conteudo.innerHTML = `<p class="carregando">Carregando…</p>`;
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

  let html = `<p class="migalha"><a href="#especificacoes">Especificações</a> / ${esc(u.codigo)}</p>
    <h1>${esc(u.titulo)}</h1><p class="notacao">${selo(u.situacao)}</p>
    <section class="cartao"><dl class="ficha">`;
  for (const [campo, valor] of Object.entries(u.campos)) {
    const v = valor === PENDENTE ? `<em class="texto-pendente">em elaboração</em>` : esc(valor);
    html += `<div><dt>${esc(campo)}</dt><dd>${v}</dd></div>`;
  }
  html += `</dl></section>`;
  for (const [titulo, corpo] of Object.entries(u.secoes)) {
    html += `<section class="cartao doc"><h2>${esc(titulo)}</h2>${corpo ? markdown(corpo) : `<p class="pendente">${AVISO_PENDENTE}</p>`}</section>`;
  }
  html += `<nav class="paginacao" aria-label="Outras especificações">
      ${ant ? `<a href="#${ant.id}">← ${ant.id.toUpperCase()}</a>` : "<span></span>"}
      ${prox ? `<a href="#${prox.id}">${prox.id.toUpperCase()} →</a>` : "<span></span>"}
    </nav>
    <p class="notacao">Fonte: <a href="${esc(p.arquivo)}">${esc(p.arquivo)}</a></p>`;
  conteudo.innerHTML = html;
  conteudo.querySelectorAll(".doc").forEach((el) => ajustarLinks(el, p.arquivo));
}

async function paginaDocumento(d) {
  conteudo.innerHTML = `<h1>${esc(d.titulo)}</h1><p class="carregando">Carregando…</p>`;
  let textos;
  try {
    textos = await Promise.all(d.arquivos.map(lerArquivo));
  } catch (e) {
    erroLeitura(d.titulo, d.arquivos[0]);
    return;
  }

  const fonte = (arq) => `<p class="notacao">Fonte: <a href="${esc(arq)}">${esc(arq)}</a></p>`;
  const md = textos[0];
  const titulo = md.match(/^# (.+)$/m);
  conteudo.innerHTML = `<h1>${esc(titulo ? titulo[1] : d.titulo)}</h1>
    <section class="cartao doc" data-arquivo="${esc(d.arquivos[0])}">${markdown(titulo ? md.replace(/^# .+$/m, "") : md)}</section>
    ${fonte(d.arquivos[0])}`;
  conteudo.querySelectorAll("[data-arquivo]").forEach((el) => ajustarLinks(el, el.dataset.arquivo));
  if (d.equipe) decorarEquipe();
  await renderizarMermaid(conteudo);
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
    document.title = `${d.titulo} - Psicodata`;
    await (d.indiceUC ? paginaIndiceUC(d) : d.arquivos ? paginaDocumento(d) : paginaDiagrama(d));
  } else if (uc) {
    await paginaUC(uc);
  } else if (id === "pitch") {
    document.title = "Pitch em vídeo - Psicodata";
    paginaPitch();
  } else {
    document.title = "Psicodata - Plataforma para Psicólogos";
    paginaInicial();
  }
  window.scrollTo(0, 0);
}

menuBtn.addEventListener("click", () => {
  const aberta = nav.classList.toggle("aberta");
  menuBtn.setAttribute("aria-expanded", String(aberta));
});
window.addEventListener("hashchange", rotear);
rotear();
