# Sequência - UC-04 Gerenciar perfis e permissões
Notação: UML - Diagrama de sequência

## Diagrama
```mermaid
sequenceDiagram
  autonumber
  actor ADM as Administrador
  participant UI as InterfaceWeb
  participant SP as ServicoPermissoes
  participant RU as RepositorioUsuario
  participant A as adm:Usuario
  participant RP as RepositorioPerfil
  participant RPm as RepositorioPermissao
  participant P as perfil:Perfil
  participant AUD as ServicoAuditoria
  participant RA as RepositorioAuditoria

  ADM->>UI: seleciona perfil e permissão a conceder
  UI->>SP: concederPermissao(perfilId, codigo)
  SP->>SP: verificarAcesso(usuarioId, PERMISSAO_GERENCIAR)
  SP->>RU: buscarPorId(usuarioId)
  RU-->>SP: adm
  SP->>A: possuiPermissao(PERMISSAO_GERENCIAR)
  alt permissão negada
    A-->>SP: false
    SP->>AUD: registrar(ACESSO_NEGADO, Perfil, perfilId)
    AUD->>RA: inserir(registro)
    SP-->>UI: acesso negado (403)
    UI-->>ADM: mensagem de acesso negado
  else permissão concedida
    A-->>SP: true
    SP->>RP: buscarPorId(perfilId)
    RP-->>SP: perfil
    SP->>RPm: buscarPorCodigo(codigo)
    RPm-->>SP: permissao
    SP->>P: adicionarPermissao(permissao)
    SP->>RP: salvar(perfil)
    SP->>AUD: registrar(PERMISSAO_CONCEDIDA, Perfil, perfilId)
    AUD->>RA: inserir(registro)
    SP-->>UI: permissão concedida
    UI-->>ADM: perfil atualizado
  end
```

## Objetivo
Mostrar como o administrador concede uma permissão a um perfil de acesso e, principalmente, como o sistema verifica antes se quem fez o pedido tem a permissão `PERMISSAO_GERENCIAR`. O diagrama mostra os dois desfechos: acesso negado e permissão concedida, ambos registrados na auditoria.

## Como ler o diagrama
Os participantes ficam no topo e o tempo corre de cima para baixo. As mensagens são numeradas na ordem em que acontecem. Seta cheia é uma chamada e seta tracejada é o retorno. O bloco `alt` mostra caminhos alternativos (só um deles acontece), `opt` é um trecho que só acontece se a condição for verdadeira, `loop` se repete e as notas explicam o que ocorre dentro de um objeto.

Fluxo:
1. O administrador escolhe o perfil e a permissão, e a `InterfaceWeb` chama `concederPermissao(perfilId, codigo)` no `ServicoPermissoes` (mensagens 1 e 2).
2. A mensagem 3 é uma chamada do serviço para ele mesmo (`verificarAcesso`). Ele busca o usuário logado no `RepositorioUsuario` e pergunta ao objeto `adm:Usuario` se ele possui `PERMISSAO_GERENCIAR`.
3. **`alt` - permissão negada:** a auditoria registra `ACESSO_NEGADO`, o serviço devolve "acesso negado (403)" e a interface mostra a mensagem ao administrador.
4. **Permissão concedida:** o serviço busca o perfil no `RepositorioPerfil` e a permissão pelo código no `RepositorioPermissao`. Depois chama `adicionarPermissao(permissao)` no objeto `perfil:Perfil` e salva o perfil.
5. A auditoria registra `PERMISSAO_CONCEDIDA` e a interface mostra o perfil atualizado.

## Relação com o sistema
- Casos de uso relacionados: UC-04, UC-20
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoPermissoes`, `RepositorioUsuario`, `Usuario`, `RepositorioPerfil`, `RepositorioPermissao`, `Perfil`, `ServicoAuditoria`, `RepositorioAuditoria`
- Requisitos (RF/RNF/RN): RF01 (gerenciamento de usuários, perfis e permissões), RF10 (auditoria), RNF01 (segurança), RN01 (controle de permissões). Códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md).

## Decisões e justificativas
- **A verificação de acesso acontece no serviço, não só na interface.** Esconder o botão na tela não basta: qualquer chamada direta ao servidor também passa por `verificarAcesso`, o que atende ao RNF01 (segurança).
- **As permissões são ligadas a perfis, e não a cada usuário** (controle de acesso baseado em papéis). Conceder uma permissão ao perfil vale para todos os usuários que o têm, o que facilita a manutenção.
- **A permissão é localizada pelo código** (`buscarPorCodigo`), um identificador estável que não depende do nome exibido na tela.
- **`Perfil.adicionarPermissao()` mantém a regra dentro da entidade**, por exemplo não aceitar a mesma permissão duas vezes, em vez de espalhar essa checagem pelos serviços.
- **Tentativas negadas também são auditadas** (`ACESSO_NEGADO`), porque uma tentativa sem permissão de alterar acessos é justamente o tipo de evento que o administrador precisa enxergar.
