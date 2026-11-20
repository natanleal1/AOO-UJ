# Sequência - UC-13 Cancelar agendamento e notificar lista de espera
Notação: UML - Diagrama de sequência

## Diagrama
```mermaid
sequenceDiagram
  autonumber
  actor PSI as Psicólogo
  participant UI as InterfaceWeb
  participant SAg as ServicoAgenda
  participant RAg as RepositorioAgenda
  participant AG as ag:Agendamento
  participant AUD as ServicoAuditoria
  participant SLE as ServicoListaEspera
  participant RLE as RepositorioListaEspera
  participant LE as entrada:ListaEspera
  participant SN as «interface» ServicoNotificacao
  participant N as n:Notificacao
  participant RN as RepositorioNotificacao
  actor SEX as Serviço Externo (e-mail)

  PSI->>UI: solicita cancelamento e informa motivo
  UI->>SAg: cancelar(agendamentoId, motivo)
  SAg->>RAg: buscarAgendamento(agendamentoId)
  RAg-->>SAg: ag
  SAg->>AG: cancelar(motivo)
  alt status não permite cancelamento (CONCLUIDO, FALTOU ou CANCELADO)
    AG-->>SAg: erro de transição de estado
    SAg-->>UI: cancelamento não permitido
  else SOLICITADO ou CONFIRMADO
    AG-->>SAg: status = CANCELADO
    SAg->>RAg: salvarAgendamento(ag)
    SAg->>AUD: registrar(AGENDAMENTO_CANCELADO, Agendamento, agendamentoId)
    opt vaga liberada («extend» UC-19)
      SAg->>SLE: notificarVagas(ag)
      SLE->>RLE: listarAguardando(psicologoId)
      RLE-->>SLE: entradas AGUARDANDO
      loop para cada entrada AGUARDANDO
        SLE->>LE: notificarVaga(ag)
        Note right of LE: cria n do tipo VAGA_DISPONIVEL, canal EMAIL
        LE->>SN: enviar(n)
        SN->>SEX: e-mail via SMTP (NotificacaoEmail)
        SEX-->>SN: aceito
        SN-->>LE: true
        LE->>N: marcarEntregue()
        Note right of LE: status = NOTIFICADO
        SLE->>RN: salvar(n)
        SLE->>RLE: salvar(entrada)
      end
    end
    SAg-->>UI: agendamento CANCELADO
    UI-->>PSI: confirmação do cancelamento
  end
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
