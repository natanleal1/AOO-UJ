# Máquina de estados — Agendamento
Notação: UML — Diagrama de máquina de estados

## Diagrama
```mermaid
stateDiagram-v2
  direction LR
  [*] --> SOLICITADO : ServicoAgenda.agendar() [Vinculo ATIVO e Disponibilidade.cobre() e sem conflitaCom()] / status = SOLICITADO
  SOLICITADO --> CONFIRMADO : confirmar() [Psicologo.estaDisponivel()] / status = CONFIRMADO
  SOLICITADO --> CANCELADO : cancelar(motivo) [motivo informado] / motivoCancelamento = motivo
  CONFIRMADO --> CANCELADO : cancelar(motivo) [inicio no futuro] / motivoCancelamento = motivo e ListaEspera.notificarVaga()
  CONFIRMADO --> CONCLUIDO : concluir() [Atendimento registrado] / status = CONCLUIDO
  CONFIRMADO --> FALTOU : marcarFalta() [inicio no passado e paciente ausente] / status = FALTOU
  CANCELADO --> [*]
  CONCLUIDO --> [*]
  FALTOU --> [*]
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-11, UC-12, UC-13, UC-15
- Classes/componentes envolvidos: `Agendamento`, `StatusAgendamento`, `ListaEspera`, `Psicologo`, `Disponibilidade`, `Vinculo`, `ServicoAgenda`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
