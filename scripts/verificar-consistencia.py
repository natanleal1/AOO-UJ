# -*- coding: utf-8 -*-
"""Verificação de consistência entre os artefatos da AV3.

Uso:
  python scripts/verificar-consistencia.py              # checagens de consistência
  python scripts/verificar-consistencia.py --esqueleto  # + confere que as seções de prosa ainda são "A fazer..."

Fontes da verdade: bloco mermaid de 03-estrutura/classes-dominio.md (domínio) e 00-catalogo/catalogo.md (contrato de nomes).
Sai com código 1 se houver qualquer erro.
"""
import glob
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PENDENTE = "A fazer..."
erros = []
avisos = []


def ler(rel):
    with open(os.path.join(RAIZ, rel), encoding="utf-8") as f:
        return f.read().replace("\r\n", "\n")


def mermaid(rel):
    """Retorna o conteúdo do (único) bloco ```mermaid de um .md de diagrama."""
    blocos = re.findall(r"```mermaid\n(.*?)\n```", ler(rel), re.S)
    if len(blocos) != 1:
        erro(rel, "esperado exatamente 1 bloco mermaid, encontrados %d" % len(blocos))
        return ""
    return blocos[0]


def diagramas():
    """Todos os .md de diagrama (os que contêm bloco mermaid) nas pastas 01 a 06."""
    out = []
    for f in sorted(glob.glob(os.path.join(RAIZ, "0[1-6]-*", "**", "*.md"), recursive=True)):
        rel = os.path.relpath(f, RAIZ).replace("\\", "/")
        if "/especificacoes/" not in rel and "```mermaid" in ler(rel):
            out.append(rel)
    return out


def erro(ctx, msg):
    erros.append("[%s] %s" % (ctx, msg))


# ----------------------------------------------------------------- domínio
def carregar_dominio():
    txt = mermaid("03-estrutura/classes-dominio.md")
    classes, enums, pai = {}, {}, {}
    for m in re.finditer(r"^class (\w+)\s*\{\n(.*?)^\}", txt, re.S | re.M):
        nome, corpo = m.group(1), m.group(2)
        linhas = [l.strip() for l in corpo.splitlines() if l.strip()]
        if "<<enumeration>>" in linhas:
            enums[nome] = [l for l in linhas if l != "<<enumeration>>"]
            continue
        ops = set(re.findall(r"^\s*[+\-#~](\w+)\(", corpo, re.M))
        attrs = set(re.findall(r"^\s*[+\-#~](\w+):", corpo, re.M))
        classes[nome] = {"ops": ops, "attrs": attrs,
                         "interface": "<<interface>>" in linhas}
    for a, b in re.findall(r"^(\w+) <\|-- (\w+)", txt, re.M):
        pai[b] = a
    for a, b in re.findall(r"^(\w+) <\|\.\. (\w+)", txt, re.M):
        pai[b] = a
    return classes, enums, pai


CLASSES, ENUMS, PAI = carregar_dominio()


def ops_de(cls):
    ops = set()
    while cls:
        if cls in CLASSES:
            ops |= CLASSES[cls]["ops"]
        cls = PAI.get(cls)
    return ops


def attrs_de(cls):
    at = set()
    while cls:
        if cls in CLASSES:
            at |= CLASSES[cls]["attrs"]
        cls = PAI.get(cls)
    return at


# ----------------------------------------------------------------- catálogo
CAT = ler("00-catalogo/catalogo.md")


def secao(txt, titulo_regex):
    m = re.search(r"^#{2,3} %s.*?$(.*?)(?=^#{2,3} |\Z)" % titulo_regex, txt, re.S | re.M)
    return m.group(1) if m else ""


UCS = {}
for m in re.finditer(r"^\| (UC-\d\d) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| (Crítico|Normal) \|$", CAT, re.M):
    UCS[m.group(1)] = {"nome": m.group(2).strip(), "modulo": m.group(3).strip(),
                       "principal": m.group(4).strip(), "secundarios": m.group(5).strip(),
                       "prioridade": m.group(6)}
RELACOES = set(re.findall(r"^\| (UC-\d\d) \| «(include|extend)» \| (UC-\d\d) \|", CAT, re.M))

SERVICOS = {}
for m in re.finditer(r"^\| ((?:Servico|Repositorio)\w+) \| ([^|]+) \|", CAT, re.M):
    if m.group(1) not in CLASSES:  # ServicoNotificacao é classe de domínio, não serviço de aplicação
        SERVICOS[m.group(1)] = set(re.findall(r"(\w+)\(", m.group(2)))
TECNICOS = {"InterfaceWeb": set(), "HashSenha": {"gerarHash", "verificar"}}

CAT_CLASSES = {}
for m in re.finditer(r"^\| (\w+) \| [^|]+ \| [^|]+ \| ([\w.]+) \| (sim|não) \|", secao(CAT, r"3\. Classes"), re.M):
    CAT_CLASSES[m.group(1)] = m.group(3) == "sim"
CAT_ENUMS = {}
for m in re.finditer(r"^\| (\w+) \| ([A-Z_, ]+) \|", secao(CAT, r"4\. Enumera"), re.M):
    CAT_ENUMS[m.group(1)] = [v.strip() for v in m.group(2).split(",")]
CAT_TABELAS = set(re.findall(r"^\| ([a-z_]+) \| ", secao(CAT, r"6\. Tabelas"), re.M))

CONHECIDOS = set(CLASSES) | set(ENUMS) | set(SERVICOS) | set(TECNICOS)
WHITELIST_CAMEL = {"MySQL"}


def ops_elemento(nome):
    if nome in SERVICOS:
        return SERVICOS[nome]
    if nome in TECNICOS:
        return TECNICOS[nome]
    return ops_de(nome)


# ----------------------------------------------------------------- checagens
def chk_catalogo():
    ctx = "catalogo"
    if set(CAT_CLASSES) != set(CLASSES):
        erro(ctx, "classes do catálogo ≠ classes-dominio.md: faltam %s, sobram %s"
             % (sorted(set(CLASSES) - set(CAT_CLASSES)), sorted(set(CAT_CLASSES) - set(CLASSES))))
    if CAT_ENUMS != ENUMS:
        erro(ctx, "enumerações do catálogo ≠ classes-dominio.md")
    if len(UCS) != 21:
        erro(ctx, "esperados 21 casos de uso, encontrados %d" % len(UCS))
    for (_, _, b) in RELACOES:
        if b not in UCS:
            erro(ctx, "relação aponta para UC inexistente %s" % b)


def chk_ucs():
    diag = mermaid("02-casos-de-uso/diagrama-casos-de-uso.md")
    presentes = set("UC-" + n for n in re.findall(r'UC(\d\d)\(\["UC-\d\d ', diag))
    for uc in UCS:
        if uc not in presentes:
            erro("casos-de-uso", "%s não aparece no diagrama de casos de uso" % uc)
        m = re.search(r'UC%s\(\["(UC-\d\d) ([^"]+)"\]\)' % uc[3:], diag)
        if m and m.group(2) != UCS[uc]["nome"]:
            erro("casos-de-uso", "%s com nome diferente do catálogo: %r" % (uc, m.group(2)))
    rel = set(("UC-" + a, t, "UC-" + b) for a, t, b in re.findall(r"UC(\d\d) -\.->\|«(include|extend)»\| UC(\d\d)", diag))
    if rel != RELACOES:
        erro("casos-de-uso", "include/extend ≠ catálogo: diagrama-catálogo=%s, catálogo-diagrama=%s"
             % (sorted(rel - RELACOES), sorted(RELACOES - rel)))
    assoc = {}
    for a, b in re.findall(r"^\s*(\w+) --- (\w+)$", diag, re.M):
        ator, uc = (a, b) if b.startswith("UC") else (b, a)
        assoc.setdefault("UC-" + uc[2:], set()).add(ator)
    for uc, d in UCS.items():
        esperado = set()
        for campo in ("principal", "secundarios"):
            esperado |= set(x.strip() for x in d[campo].split(",") if x.strip() not in ("—", ""))
        if assoc.get(uc, set()) != esperado:
            erro("casos-de-uso", "%s: atores no diagrama %s ≠ catálogo %s" % (uc, sorted(assoc.get(uc, set())), sorted(esperado)))
    # especificações
    for uc, d in UCS.items():
        arqs = glob.glob(os.path.join(RAIZ, "02-casos-de-uso", "especificacoes", uc + "-*.md"))
        if len(arqs) != 1:
            erro("especificacoes", "%s: esperado 1 arquivo, encontrados %d" % (uc, len(arqs)))
            continue
        rel_path = os.path.relpath(arqs[0], RAIZ)
        t = ler(rel_path)
        campos = dict(re.findall(r"^\| ([^|]+?) \| ([^|]*?) \|$", t, re.M))
        if "```" in t:
            erro(rel_path, "especificação contém bloco de código (```); a tabela e as seções não renderizam")
        if not t.startswith("# %s — %s" % (uc, d["nome"])):
            erro(rel_path, "título não confere com o catálogo")
        if campos.get("Módulo") != d["modulo"]:
            erro(rel_path, "módulo ≠ catálogo")
        if campos.get("Prioridade") != d["prioridade"]:
            erro(rel_path, "prioridade ≠ catálogo")
        if not campos.get("Ator principal", "").startswith(d["principal"]):
            erro(rel_path, "ator principal ≠ catálogo")
        sec_spec = re.findall(r"\b([A-Z]{3})\b", campos.get("Atores secundários", ""))
        sec_cat = [x.strip() for x in d["secundarios"].split(",") if x.strip() != "—"]
        if sec_spec != sec_cat:
            erro(rel_path, "atores secundários ≠ catálogo")
        bloco = secao(t, "Classes envolvidas")
        for c in re.findall(r"`(\w+)`", bloco):
            if c not in CONHECIDOS:
                erro(rel_path, "classe/serviço não catalogado: %s" % c)
        for link in re.findall(r"\]\(([^)]+)\)", secao(t, "Diagramas relacionados")):
            if not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(arqs[0]), link))):
                erro(rel_path, "link quebrado: %s" % link)
    # UC citados em qualquer artefato
    for f in glob.glob(os.path.join(RAIZ, "**", "*.md"), recursive=True):
        for uc in set(re.findall(r"UC-\d\d", open(f, encoding="utf-8").read())):
            if uc not in UCS:
                erro(os.path.relpath(f, RAIZ), "UC inexistente no catálogo: %s" % uc)


def classe_do_rotulo(rotulo):
    r = re.sub(r"«[^»]*»", "", rotulo)
    if ":" in r:
        r = r.split(":", 1)[1]
    toks = re.findall(r"\w+", r)
    return toks[-1] if toks else ""


def chk_mensagem(ctx, destino, texto):
    m = re.match(r"\s*(\w+)\(", texto)
    if not m:
        erro(ctx, "mensagem para %s não é uma operação: %r" % (destino, texto))
        return
    if destino not in CONHECIDOS:
        erro(ctx, "participante não catalogado: %s" % destino)
    elif m.group(1) not in ops_elemento(destino):
        erro(ctx, "operação %s() não existe em %s" % (m.group(1), destino))


def chk_sequencias():
    for f in sorted(glob.glob(os.path.join(RAIZ, "04-comportamento", "sequencia-UC-*.md"))):
        ctx = os.path.relpath(f, RAIZ)
        uc = re.search(r"UC-\d\d", os.path.basename(f)).group(0)
        if uc not in UCS:
            erro(ctx, "UC do nome do arquivo não existe: %s" % uc)
        t = mermaid(ctx)
        part = {}
        for tipo, alias, rot in re.findall(r"^\s*(participant|actor)\s+(\w+)(?:\s+as\s+(.+))?$", t, re.M):
            cls = classe_do_rotulo(rot or alias)
            part[alias] = ("ator", cls) if tipo == "actor" else ("obj", cls)
            if tipo == "participant" and cls not in CONHECIDOS:
                erro(ctx, "participante %s (%s) não catalogado" % (alias, cls))
        for org, seta, dst, txt in re.findall(r"^\s*(\w+)\s*(-->>|->>|--x|-x|--\)|-\))\s*(\w+)\s*:\s*(.+)$", t, re.M):
            if seta.startswith("--"):
                continue  # retorno
            if dst not in part:
                erro(ctx, "destino não declarado: %s" % dst)
                continue
            tipo, cls = part[dst]
            if tipo == "ator" or cls == "InterfaceWeb":
                continue
            chk_mensagem(ctx, cls, txt)
        if not re.search(r"^\s*(alt|opt)\b", t, re.M):
            erro(ctx, "sem fragmento alt/opt")
        if "UC-20" in [b for a, _, b in RELACOES if a == uc] and "ServicoAuditoria" not in t:
            erro(ctx, "%s inclui UC-20 mas não chama ServicoAuditoria" % uc)


def chk_comunicacao():
    rel = "04-comportamento/comunicacao-cancelamento-lista-espera.md"
    t = mermaid(rel)
    nos = {}
    for nid, rot in re.findall(r'^\s*(\w+)\[\["(.+?)"\]\]', t, re.M):
        nos[nid] = ("ator", rot)
    for nid, rot in re.findall(r'^\s*(\w+)\["(.+?)"\]', t, re.M):
        cls = classe_do_rotulo(rot)
        nos[nid] = ("obj", cls)
        if cls not in CONHECIDOS:
            erro(rel, "instância de classe não catalogada: %s" % cls)
    numeros = []
    for org, rot, dst in re.findall(r'^\s*(\w+) -- "(.+?)" --> (\w+)', t, re.M):
        tipo, cls = nos.get(dst, ("?", "?"))
        for parte in rot.split("<br/>"):
            m = re.match(r"^(\d+(?:\.\d+)*)\s*(?:\*?\s*\[[^\]]*\])?\s*:\s*(.+)$", parte)
            if not m:
                if org in nos and nos[org][0] == "ator":
                    continue  # interação do ator com a tela
                erro(rel, "mensagem sem numeração: %r" % parte)
                continue
            numeros.append(m.group(1))
            if tipo == "ator" or cls == "InterfaceWeb":
                continue
            chk_mensagem(rel, cls, m.group(2))
    if len(numeros) != len(set(numeros)):
        erro(rel, "numeração de mensagens repetida")


def chk_estados():
    alvo = {"03-estrutura/estados-agendamento.md": ("Agendamento", "StatusAgendamento"),
            "03-estrutura/estados-usuario.md": ("Usuario", "StatusUsuario")}
    for rel, (cls, enum) in alvo.items():
        t = mermaid(rel)
        estados = set()
        for a, b, rot in re.findall(r"^\s*(\[\*\]|\w+)\s*-->\s*(\[\*\]|\w+)(?:\s*:\s*(.+))?$", t, re.M):
            estados |= {a, b}
            if not rot:
                if a != "[*]" and b != "[*]":
                    erro(rel, "transição %s → %s sem evento" % (a, b))
                continue
            for q, op in re.findall(r"(?:(\w+)\.)?(\w+)\(", rot):
                dono = q or cls
                if dono not in CONHECIDOS:
                    erro(rel, "classe não catalogada: %s" % dono)
                elif op not in ops_elemento(dono):
                    erro(rel, "operação %s.%s() não existe" % (dono, op))
            if b != "[*]" and not re.search(r"\w+\(", rot):
                erro(rel, "transição %s → %s sem evento()" % (a, b))
        estados.discard("[*]")
        fora = estados - set(ENUMS[enum])
        if fora:
            erro(rel, "estados fora de %s: %s" % (enum, sorted(fora)))
        faltam = set(ENUMS[enum]) - estados
        if faltam:
            erro(rel, "valores de %s sem estado: %s" % (enum, sorted(faltam)))


def chk_objetos():
    rel = "03-estrutura/diagrama-objetos.md"
    t = mermaid(rel)
    for m in re.finditer(r'^\s*class (\w+)\["(\w+) : (\w+)"\]\s*\{\n(.*?)^\s*\}', t, re.S | re.M):
        cls = m.group(3)
        if cls not in CLASSES:
            erro(rel, "classe inexistente: %s" % cls)
            continue
        for at in re.findall(r"^\s*(\w+) =", m.group(4), re.M):
            if at not in attrs_de(cls):
                erro(rel, "%s não tem atributo %s" % (cls, at))
        for at in re.findall(r"^\s*status = (\w+)", m.group(4), re.M):
            enums_ok = [v for e in ENUMS.values() for v in e]
            if at not in enums_ok:
                erro(rel, "valor de status fora das enumerações: %s" % at)


def chk_nomes_gerais():
    """CamelCase e chamadas Classe.op() citadas em diagramas precisam existir."""
    for rel in diagramas():
        if rel == "03-estrutura/classes-dominio.md":
            continue
        t = mermaid(rel)
        for tok in set(re.findall(r"\b[A-Z][a-z]+(?:[A-Z][a-z]*)+\b", t)):
            if tok not in CONHECIDOS and tok not in WHITELIST_CAMEL:
                erro(rel, "nome não catalogado: %s" % tok)
        for c, op in set(re.findall(r"\b([A-Z]\w+)\.(\w+)\(", t)):
            if c not in CONHECIDOS:
                erro(rel, "classe não catalogada: %s" % c)
            elif op not in ops_elemento(c):
                erro(rel, "operação %s.%s() não existe" % (c, op))


def chk_persistencia():
    sql = ler("06-persistencia/schema.sql")
    der = mermaid("06-persistencia/der-logico.md")
    mp = ler("06-persistencia/mapeamento-classe-tabela.md")
    dic = ler("06-persistencia/dicionario-de-dados.md")
    t_sql = {}
    for m in re.finditer(r"CREATE TABLE (\w+) \((.*?)\n\) ENGINE", sql, re.S):
        t_sql[m.group(1)] = [c for c in re.findall(r"^  (\w+) ", m.group(2), re.M) if c != "CONSTRAINT"]
    t_der = {}
    for m in re.finditer(r"^  (\w+) \{\n(.*?)^  \}", der, re.S | re.M):
        t_der[m.group(1)] = re.findall(r"^    \S+ (\w+)", m.group(2), re.M)
    t_map = dict((tab, cls) for cls, tab in re.findall(r"^\| ([^|]+?) \| ([a-z_]+) \| [^|]+ \|$", secao(mp, "Classes e associa"), re.M))
    t_dic = set(re.findall(r"^## ([a-z_]+)$", dic, re.M))
    conjuntos = {"schema.sql": set(t_sql), "der-logico.md": set(t_der), "mapeamento": set(t_map),
                 "dicionário": t_dic, "catálogo §6": CAT_TABELAS}
    base = set(t_sql)
    for nome, s in conjuntos.items():
        if s != base:
            erro("persistencia", "tabelas de %s ≠ schema.sql: faltam %s, sobram %s" % (nome, sorted(base - s), sorted(s - base)))
    for tab, cols in t_sql.items():
        if tab in t_der and t_der[tab] != cols:
            erro("persistencia", "colunas de %s no DER ≠ schema.sql" % tab)
    # classe persistente ↔ tabela
    classes_mapeadas = set(t_map.values())
    for cls, persistente in CAT_CLASSES.items():
        if persistente and cls not in classes_mapeadas:
            erro("persistencia", "classe persistente sem tabela: %s" % cls)
    for tab, cls in t_map.items():
        if not cls.startswith("associação") and cls not in CLASSES:
            erro("persistencia", "tabela %s mapeada para classe inexistente %s" % (tab, cls))
    # atributo ↔ coluna (sem órfãos)
    pares = set(re.findall(r"^\| (\w+) \| (\w+) \| [a-z_]+ \| [a-z_]+ \|", secao(mp, "Atributos e colunas"), re.M))
    for cls, persistente in CAT_CLASSES.items():
        if persistente:
            for at in CLASSES[cls]["attrs"]:
                if (cls, at) not in pares:
                    erro("persistencia", "atributo sem coluna no mapeamento: %s.%s" % (cls, at))
    if re.search(r"\bsenha\b(?!_hash)", sql.split("USE ")[1], re.I):
        erro("schema.sql", "coluna de senha em texto puro")


def chk_diagramas():
    esperados = ["01-requisitos/diagrama-contexto.md", "02-casos-de-uso/diagrama-casos-de-uso.md",
                 "03-estrutura/classes-dominio.md", "03-estrutura/diagrama-objetos.md",
                 "03-estrutura/estados-agendamento.md", "03-estrutura/estados-usuario.md",
                 "04-comportamento/sequencia-UC-01-autenticar.md", "04-comportamento/sequencia-UC-04-gerenciar-permissoes.md",
                 "04-comportamento/sequencia-UC-11-agendar-consulta.md", "04-comportamento/sequencia-UC-13-cancelar-e-notificar.md",
                 "04-comportamento/comunicacao-cancelamento-lista-espera.md", "04-comportamento/atividades-agendamento.md",
                 "05-arquitetura/pacotes.md", "05-arquitetura/componentes.md", "05-arquitetura/implantacao.md",
                 "06-persistencia/der-logico.md"]
    achados = diagramas()
    for rel in esperados:
        if rel not in achados:
            erro(rel, "diagrama ausente ou sem bloco mermaid")
    for rel in achados:
        mermaid(rel)
        t = ler(rel)
        for s in ("## Diagrama", "## Objetivo", "## Como ler o diagrama", "## Relação com o sistema", "## Decisões e justificativas"):
            if s not in t:
                erro(rel, "seção ausente: %s" % s)


def chk_matriz():
    t = ler("08-rastreabilidade/matriz-rastreabilidade.md")
    linhas = re.findall(r"^\| \[(UC-\d\d)\]", t, re.M)
    if sorted(linhas) != sorted(UCS) or len(linhas) != len(set(linhas)):
        erro("matriz", "deve haver exatamente uma linha por UC do catálogo")


def chk_readme():
    for f in glob.glob(os.path.join(RAIZ, "**", "*"), recursive=True):
        rel = os.path.relpath(f, RAIZ)
        if os.path.basename(f).lower() == "readme.md" and os.path.dirname(rel):
            avisos.append("README fora da raiz: %s (só o README principal deve existir)" % rel)


def chk_esqueleto():
    def so_pendente(rel, titulo):
        corpo = secao(ler(rel), re.escape(titulo)).strip()
        if corpo != PENDENTE:
            erro(rel, "seção '%s' não é exatamente '%s'" % (titulo, PENDENTE))
    if True:
        for md in diagramas():
            for s in ("Objetivo", "Como ler o diagrama", "Decisões e justificativas"):
                so_pendente(md, s)
            if "- Requisitos (RF/RNF/RN): %s" % PENDENTE not in ler(md):
                erro(md, "linha de requisitos alterada")
    for f in glob.glob(os.path.join(RAIZ, "02-casos-de-uso", "especificacoes", "*.md")):
        rel = os.path.relpath(f, RAIZ)
        for s in ("Objetivo", "Pré-condições", "Pós-condições", "Fluxo principal", "Fluxos alternativos", "Fluxos de exceção"):
            so_pendente(rel, s)
        for campo in ("Responsável", "Requisitos rastreados (RF/RN)"):
            if "| %s | %s |" % (campo, PENDENTE) not in ler(rel):
                erro(rel, "campo '%s' não é '%s'" % (campo, PENDENTE))
    so_pendente("06-persistencia/modelo-relacional.md", "Justificativa de normalização")
    so_pendente("06-persistencia/modelo-relacional.md", "Estratégia de herança")
    so_pendente("06-persistencia/mapeamento-classe-tabela.md", "Decisões e justificativas")
    for linha in re.findall(r"^\| \[UC-\d\d\].*$", ler("08-rastreabilidade/matriz-rastreabilidade.md"), re.M):
        if [c.strip() for c in linha.strip("|").split("|")][-4:] != [PENDENTE] * 4:
            erro("matriz", "colunas RF/RN/RNF/Teste alteradas: %s" % linha[:40])


def main():
    for chk in (chk_catalogo, chk_ucs, chk_sequencias, chk_comunicacao, chk_estados, chk_objetos,
                chk_nomes_gerais, chk_persistencia, chk_diagramas, chk_matriz, chk_readme):
        chk()
    if "--esqueleto" in sys.argv:
        chk_esqueleto()
    for a in avisos:
        print("AVISO", a)
    for e in erros:
        print("ERRO ", e)
    print("\n%d classes, %d enumerações, %d UCs, %d serviços/repositórios verificados — %d erro(s), %d aviso(s)."
          % (len(CLASSES), len(ENUMS), len(UCS), len(SERVICOS), len(erros), len(avisos)))
    sys.exit(1 if erros else 0)


if __name__ == "__main__":
    main()
