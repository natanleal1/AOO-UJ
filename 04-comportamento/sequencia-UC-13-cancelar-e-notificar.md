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
Mostrar como o psicólogo cancela um agendamento e como a vaga liberada é reaproveitada: os pacientes da lista de espera daquele psicólogo recebem um e-mail avisando do horário disponível. É o fluxo da principal inovação da Psicodata, a lista de espera com notificação.

## Como ler o diagrama
Os participantes ficam no topo e o tempo corre de cima para baixo. As mensagens são numeradas na ordem em que acontecem. Seta cheia é uma chamada e seta tracejada é o retorno. O bloco `alt` mostra caminhos alternativos (só um deles acontece), `opt` é um trecho que só acontece se a condição for verdadeira, `loop` se repete e as notas explicam o que ocorre dentro de um objeto. O participante marcado com «interface» é um contrato que pode ter mais de uma implementação. O ator à direita é o serviço de e-mail externo.

Fluxo:
1. O psicólogo pede o cancelamento e informa o motivo. A `InterfaceWeb` chama `cancelar(agendamentoId, motivo)` no `ServicoAgenda`, que busca o agendamento (mensagens 1 a 4).
2. O serviço chama `cancelar(motivo)` no objeto `ag:Agendamento`. **`alt` - status `CONCLUIDO`, `FALTOU` ou `CANCELADO`:** a transição não é permitida e a interface recebe "cancelamento não permitido".
3. **`SOLICITADO` ou `CONFIRMADO`:** o status passa a `CANCELADO`, o agendamento é salvo e a auditoria registra `AGENDAMENTO_CANCELADO`.
4. **Bloco `opt` - vaga liberada («extend» UC-19):** o `ServicoListaEspera` lista as entradas `AGUARDANDO` do psicólogo. No `loop`, cada entrada cria uma `Notificacao` do tipo `VAGA_DISPONIVEL` pelo canal `EMAIL` e a envia pelo `ServicoNotificacao`, que entrega ao serviço de e-mail via SMTP (`NotificacaoEmail`).
5. Com o envio aceito, a notificação é marcada como entregue, a entrada passa a `NOTIFICADO` e as duas são salvas.
6. Por fim, o psicólogo recebe a confirmação do cancelamento.

## Relação com o sistema
- Casos de uso relacionados: UC-13, UC-19, UC-20
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoAgenda`, `RepositorioAgenda`, `Agendamento`, `ServicoAuditoria`, `ServicoListaEspera`, `RepositorioListaEspera`, `ListaEspera`, `ServicoNotificacao`, `Notificacao`, `RepositorioNotificacao`
- Requisitos (RF/RNF/RN): RF05 (confirmação e cancelamento), RF06 (lista de espera), RF09 (envio de notificações), RF10 (auditoria), RNF04 (confiabilidade), RN05 (lista de espera), RN06 (notificações). Códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md).

## Decisões e justificativas
- **Quem decide se o cancelamento é permitido é o próprio `Agendamento`.** Ele aplica as regras da [máquina de estados](../03-estrutura/estados-agendamento.md): agendamentos já concluídos, com falta ou cancelados não podem ser cancelados de novo.
- **O motivo é obrigatório e o cancelamento é auditado**, para que fique registrado quem cancelou, quando e por quê.
- **`ServicoNotificacao` é uma interface.** A lista de espera não conhece o provedor de e-mail. `NotificacaoEmail` é a implementação atual e, se no futuro houver SMS ou WhatsApp, basta criar outra implementação sem mudar este fluxo.
- **A notificação é gravada com status de entrega** (`marcarEntregue`), o que permite saber quem foi avisado e reenviar em caso de falha.
- **A notificação só avisa, não reserva o horário.** O paciente interessado agenda normalmente pelo UC-11, que repete as verificações de vínculo, disponibilidade e conflito.
- **A notificação é opcional («extend» UC-19)**: ela só acontece quando há vaga liberada e entradas aguardando, por isso fica dentro de um `opt`.
