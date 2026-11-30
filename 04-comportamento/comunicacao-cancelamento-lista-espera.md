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
Mostrar como os objetos e componentes colaboram, e em que ordem trocam mensagens, quando um agendamento é cancelado e a vaga liberada é oferecida a quem está na lista de espera. O diagrama detalha a divisão de responsabilidades entre interface, serviços e repositórios nesse fluxo.

## Como ler o diagrama
Cada caixa é um participante (interface, serviço, repositório ou entidade) e as setas são mensagens. Os números nos rótulos indicam a ordem de execução (1, 2, 3...). Numerações compostas, como 1.1 ou 1.2, indicam chamadas aninhadas, feitas durante a execução da mensagem de nível superior.
Fluxo: a InterfaceWeb envia o pedido de cancelamento ao ServicoAgenda. O serviço busca e atualiza o Agendamento por meio do RepositorioAgenda, registra a operação no ServicoAuditoria e então aciona o ServicoListaEspera, que consulta a ListaEspera pelo RepositorioListaEspera. Havendo interessados, o ServicoNotificacao cria a Notificacao, persiste-a pelo RepositorioNotificacao e a envia.


## Relação com o sistema
- Casos de uso relacionados: UC-13, UC-19, UC-20
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoAgenda`, `RepositorioAgenda`, `Agendamento`, `ServicoAuditoria`, `ServicoListaEspera`, `RepositorioListaEspera`, `ListaEspera`, `ServicoNotificacao`, `Notificacao`, `RepositorioNotificacao`
•	Requisitos funcionais: cancelar agendamento; manter lista de espera; notificar interessados quando uma vaga for liberada; registrar auditoria.
•	Requisitos não funcionais: rastreabilidade das ações e baixo acoplamento entre serviços e persistência.
•	Regras de negócio: o cancelamento exige motivo e o início do agendamento no futuro; a ordem da lista de espera deve ser respeitada ao notificar.


## Decisões e justificativas
•	A interface não acessa repositórios diretamente: toda regra de negócio passa pelos serviços, mantendo as responsabilidades separadas em camadas.
•	Cada repositório trata de uma única entidade (agenda, lista de espera, notificações), o que facilita testes e futuras trocas de tecnologia de persistência.
•	O ServicoAuditoria é chamado pelo serviço de agenda, de modo que todo cancelamento fique registrado, independentemente de haver ou não alguém na lista de espera.
•	A notificação é responsabilidade de um serviço próprio (ServicoNotificacao), separando a regra de quem deve ser avisado da forma como o aviso é enviado.
•	O diagrama de comunicação foi preferido ao de sequência por destacar quais componentes se relacionam, e não apenas a ordem temporal.

