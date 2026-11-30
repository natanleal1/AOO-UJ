# Máquina de estados - Agendamento
Notação: UML - Diagrama de máquina de estados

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
Descrever o ciclo de vida de um agendamento: quais estados ele pode assumir, quais eventos provocam as transições e quais condições (guardas) e efeitos (ações) se aplicam em cada uma. O diagrama impede transições inválidas, por exemplo concluir um agendamento que nunca foi confirmado.

## Como ler o diagrama
O círculo preto é o ponto de partida e o círculo com anel é o fim. Os retângulos arredondados são os estados. Cada seta é uma transição e segue o formato evento(parâmetros) [guarda] / ação: o evento dispara a transição, a guarda entre colchetes precisa ser verdadeira e a ação, após a barra, é executada durante a mudança.
Fluxo principal: ServicoAgenda.agendar() cria o agendamento em SOLICITADO, desde que o vínculo esteja ATIVO, a disponibilidade cubra o horário e não haja conflito. Em seguida, confirmar() leva a CONFIRMADO, se o psicólogo estiver disponível. De CONFIRMADO, o agendamento pode ir para CONCLUIDO (atendimento registrado), FALTOU (horário já passou e o paciente não compareceu) ou CANCELADO (cancelamento antes do horário). Também é possível cancelar a partir de SOLICITADO, informando o motivo.


## Relação com o sistema
- Casos de uso relacionados: UC-11, UC-12, UC-13, UC-15
- Classes/componentes envolvidos: `Agendamento`, `StatusAgendamento`, `ListaEspera`, `Psicologo`, `Disponibilidade`, `Vinculo`, `ServicoAgenda`
Disponibilidade, Vinculo, ServicoAgenda.
•	Requisitos funcionais: solicitar, confirmar, cancelar e concluir agendamentos; registrar falta do paciente; notificar a lista de espera quando surgir vaga.
•	Requisitos não funcionais: consistência dos dados, com o status alterado apenas pelas operações previstas.
•	Regras de negócio: agendar exige vínculo ativo, horário coberto pela disponibilidade e ausência de conflito; cancelar exige motivo; cancelar um agendamento confirmado só é permitido se o início for no futuro; concluir exige atendimento registrado; marcar falta exige que o início já tenha passado.


## Decisões e justificativas
•	Os estados finais são CONCLUIDO, FALTOU e CANCELADO. Depois de atingi-los, o agendamento não muda mais, preservando o histórico.
•	O estado SOLICITADO existe separadamente de CONFIRMADO porque a confirmação depende da decisão do psicólogo e da disponibilidade naquele momento.
•	O cancelamento grava o motivo (motivoCancelamento) para fins de auditoria e relatório.
•	Cancelar um agendamento confirmado aciona ListaEspera.notificarVaga(), de modo que o horário liberado possa ser reaproveitado. Cancelar a partir de SOLICITADO não aciona a lista de espera, pois o horário ainda não estava reservado.
•	FALTOU é um estado distinto de CANCELADO para diferenciar ausência sem aviso de desistência informada.

