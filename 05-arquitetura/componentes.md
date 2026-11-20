# Diagrama de componentes
Notação: UML - Diagrama de componentes (convenção flowchart)

## Diagrama
```mermaid
flowchart LR
  WEB["«component»<br/>Interface Web"]
  API["«component»<br/>API REST"]

  subgraph APP["«component» Aplicação"]
    direction TB
    sa["ServicoAutenticacao"]
    su["ServicoUsuarios"]
    sp["ServicoPermissoes (RBAC)"]
    sc["ServicoCadastros"]
    sag["ServicoAgenda"]
    sat["ServicoAtendimento"]
    sle["ServicoListaEspera"]
    saud["ServicoAuditoria"]
  end

  DOM["«component»<br/>Domínio"]
  PER["«component»<br/>Persistência"]
  SEG["«component»<br/>Segurança (hash de senha)"]
  NOT["«component»<br/>NotificacaoEmail"]
  DB[("MySQL 8")]
  SMTP[["«external» Servidor SMTP"]]

  iHTTP(("HTTP/JSON"))
  iSRV(("Servico*"))
  iREP(("Repositorio*"))
  iHASH(("HashSenha"))
  iNOT(("ServicoNotificacao"))

  API ---|provê| iHTTP
  WEB -.->|requer| iHTTP
  APP ---|provê| iSRV
  API -.->|requer| iSRV
  PER ---|provê| iREP
  APP -.->|requer| iREP
  SEG ---|provê| iHASH
  DOM -.->|requer| iHASH
  NOT ---|provê| iNOT
  DOM -.->|requer| iNOT
  APP -.->|requer| iNOT

  APP -.->|«uses»| DOM
  PER -.->|«uses»| DOM
  SEG -.->|«uses»| DOM
  NOT -.->|«uses»| DOM

  PER -->|SQL| DB
  NOT -->|SMTP| SMTP
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-19
- Classes/componentes envolvidos: `Interface Web`, `API REST`, `Aplicação`, `Domínio`, `Persistência`, `Segurança`, `NotificacaoEmail`, `HashSenha`, `ServicoNotificacao`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
