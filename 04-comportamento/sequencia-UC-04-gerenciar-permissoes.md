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
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-04, UC-20
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoPermissoes`, `RepositorioUsuario`, `Usuario`, `RepositorioPerfil`, `RepositorioPermissao`, `Perfil`, `ServicoAuditoria`, `RepositorioAuditoria`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
