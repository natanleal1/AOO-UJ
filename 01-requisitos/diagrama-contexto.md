# Diagrama de contexto
Notação: Diagrama de contexto (flowchart)

## Diagrama
```mermaid
flowchart LR
  ADM[["«ator» Administrador"]]
  ATD[["«ator» Atendente"]]
  PSI[["«ator» Psicólogo"]]
  PAC[["«ator» Paciente"]]
  SEX[["«ator» Serviço Externo (e-mail)"]]
  SIS(("Plataforma para Psicólogos"))

  ADM -- "usuários, perfis, permissões, cadastros" --> SIS
  SIS -- "painel, listagens, registros de auditoria" --> ADM
  ATD -- "pacientes, vínculos, agendamentos, lista de espera" --> SIS
  SIS -- "agenda, disponibilidade, conflitos" --> ATD
  PSI -- "disponibilidade, confirmações, cancelamentos, atendimentos" --> SIS
  SIS -- "agenda, pacientes vinculados, histórico" --> PSI
  PAC -- "login, cancelamento, consulta de dados próprios" --> SIS
  SIS -- "agenda e informações próprias" --> PAC
  SIS -- "Notificacao (CONFIRMACAO, VAGA_DISPONIVEL, LEMBRETE_CONSULTA)" --> SEX
  SEX -- "status de entrega" --> SIS
  SEX -. "e-mail" .-> PAC

  classDef sistema fill:#e8f1fb,stroke:#1f5f99,stroke-width:2px
  classDef externo fill:#fff4e0,stroke:#b9770e
  class SIS sistema
  class SEX externo
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-03, UC-11, UC-13, UC-17, UC-19
- Classes/componentes envolvidos: `Notificacao`, `ServicoNotificacao`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
