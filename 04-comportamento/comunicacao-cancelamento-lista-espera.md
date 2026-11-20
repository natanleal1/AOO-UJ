# Comunicação - cancelamento com lista de espera
Notação: UML - Diagrama de comunicação (convenção flowchart)

## Diagrama
```mermaid
flowchart LR
  PSI[["«ator» Psicólogo"]]
  UI["ui : InterfaceWeb"]
  SAg["sa : ServicoAgenda"]
  RAg["ra : RepositorioAgenda"]
  AG["ag : Agendamento"]
  AUD["aud : ServicoAuditoria"]
  SLE["sle : ServicoListaEspera"]
  RLE["rle : RepositorioListaEspera"]
  LE["entrada : ListaEspera"]
  SN["«interface» ServicoNotificacao"]
  N["n : Notificacao"]
  RN["rn : RepositorioNotificacao"]
  SEX[["«ator» Serviço Externo (e-mail)"]]

  PSI -- "solicita cancelamento" --> UI
  UI -- "1: cancelar(agendamentoId, motivo)" --> SAg
  SAg -- "1.1: buscarAgendamento(agendamentoId)<br/>1.3: salvarAgendamento(ag)" --> RAg
  SAg -- "1.2: cancelar(motivo)" --> AG
  SAg -- "1.4: registrar(AGENDAMENTO_CANCELADO, Agendamento, agendamentoId)" --> AUD
  SAg -- "1.5 [vaga liberada]: notificarVagas(ag)" --> SLE
  SLE -- "1.5.1: listarAguardando(psicologoId)<br/>1.5.4: salvar(entrada)" --> RLE
  SLE -- "1.5.2 *[para cada entrada AGUARDANDO]: notificarVaga(ag)" --> LE
  LE -- "1.5.2.1: enviar(n)" --> SN
  SN -- "1.5.2.1.1: e-mail VAGA_DISPONIVEL via SMTP" --> SEX
  LE -- "1.5.2.2: marcarEntregue()" --> N
  SLE -- "1.5.3: salvar(n)" --> RN
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-13, UC-19, UC-20
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoAgenda`, `RepositorioAgenda`, `Agendamento`, `ServicoAuditoria`, `ServicoListaEspera`, `RepositorioListaEspera`, `ListaEspera`, `ServicoNotificacao`, `Notificacao`, `RepositorioNotificacao`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
