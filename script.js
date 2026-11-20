// Site dos diagramas: lê os .md do próprio repositório, então qualquer texto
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
  for (const d of DIAGRAMAS) {
    if (!m.has(d.grupo)) m.set(d.grupo, []);
    m.get(d.grupo).push(d);
  }
  return m;
}

function esc(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function markdown(texto) {
  return DOMPurify.sanitize(marked.parse(texto));
}

function montarNav(atual) {
  let html = `<h2>Visão geral</h2><a href="#" ${atual ? "" : 'aria-current="page"'}>Início</a>`;
  for (const [grupo, itens] of grupos()) {
    html += `<h2>${esc(grupo)}</h2>`;
    for (const d of itens) {
      html += `<a href="#${d.id}" ${d.id === atual ? 'aria-current="page"' : ""}>${esc(d.titulo)}</a>`;
    }
  }
  nav.innerHTML = html;
}

function paginaInicial() {
  let html = `
    <section class="intro">
      <h1>Plataforma para Psicólogos</h1>
      <p class="notacao">Modelagem Orientada a Objetos · AV3 · ${DIAGRAMAS.length} diagramas</p>
      <div class="cartao">
        <p>Atividade acadêmica com a modelagem de uma plataforma que centraliza o gerenciamento de psicólogos,
        pacientes, usuários, agendamentos e atendimentos. Os diagramas abaixo foram feitos em Mermaid e todos os
        dados de exemplo são fictícios.</p>
        <ul class="equipe">
          <li>Natan Leal</li><li>Edson Damasio</li><li>Mateus Fiuza</li><li>Davi Luis</li>
        </ul>
      </div>
    </section>`;
  for (const [grupo, itens] of grupos()) {
    html += `<h2 class="grupo-titulo">${esc(grupo)}</h2><div class="grade">`;
    for (const d of itens) {
      html += `<a href="#${d.id}"><small>${esc(d.arquivo.split("/")[0])}</small>${esc(d.titulo)}</a>`;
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

async function paginaDiagrama(d) {
  conteudo.innerHTML = `<h1>${esc(d.titulo)}</h1><p class="carregando">Carregando diagrama…</p>`;
  let md;
  try {
    const resp = await fetch(d.arquivo, { cache: "no-cache" });
    if (!resp.ok) throw new Error(resp.status);
    md = (await resp.text()).replace(/\r\n/g, "\n");
  } catch (e) {
    conteudo.innerHTML = `<h1>${esc(d.titulo)}</h1>
      <p class="erro">Não foi possível ler <code>${esc(d.arquivo)}</code>. Abra o site por um servidor
      (GitHub Pages ou <code>python -m http.server</code>), não direto pelo arquivo.</p>`;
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
    html += `<section class="cartao"><h2>${esc(s)}</h2>${textoSecao(s, secoes[s])}</section>`;
  }
  html += `<p class="notacao">Fonte: <a href="${esc(d.arquivo)}">${esc(d.arquivo)}</a></p>`;
  conteudo.innerHTML = html;

  const alvo = document.getElementById("diagrama");
  try {
    const { svg } = await mermaid.render(`mmd-${++renderizacoes}`, codigo);
    alvo.innerHTML = svg;
    prepararZoom(alvo.querySelector("svg"));
  } catch (e) {
    alvo.innerHTML = `<p class="erro">Erro ao renderizar o diagrama: ${esc(String(e.message || e))}</p>`;
  }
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
  const d = DIAGRAMAS.find((x) => x.id === id);
  montarNav(d ? d.id : null);
  nav.classList.remove("aberta");
  menuBtn.setAttribute("aria-expanded", "false");
  if (d) {
    document.title = `${d.titulo} - Plataforma para Psicólogos`;
    await paginaDiagrama(d);
  } else {
    document.title = "Plataforma para Psicólogos - Diagramas";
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
