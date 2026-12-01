# Sequência - UC-11 Agendar consulta
Notação: UML - Diagrama de sequência

## Diagrama
```mermaid
sequenceDiagram
  autonumber
  actor ATD as Atendente
  participant UI as InterfaceWeb
  participant SAg as ServicoAgenda
  participant RV as RepositorioVinculo
  participant RPs as RepositorioPsicologo
  participant PS as psi:Psicologo
  participant D as disp:Disponibilidade
  participant RAg as RepositorioAgenda
  participant AX as existente:Agendamento
  participant SLE as ServicoListaEspera
  participant RLE as RepositorioListaEspera
  participant AUD as ServicoAuditoria

  ATD->>UI: escolhe paciente, psicólogo e horário
  UI->>SAg: agendar(psicologoId, pacienteId, inicio, fim)
  SAg->>RV: buscarAtivo(psicologoId, pacienteId)
  RV-->>SAg: vinculo ou nulo
  alt sem Vinculo ATIVO
    SAg-->>UI: erro: paciente sem vínculo ativo
  else Vinculo ATIVO
    rect rgba(200, 200, 200, 0.15)
      Note over SAg,AX: «include» UC-21 Verificar disponibilidade e conflitos
      SAg->>SAg: verificarDisponibilidade(psicologoId, inicio, fim)
      SAg->>RPs: buscarPorId(psicologoId)
      RPs-->>SAg: psi
      SAg->>PS: estaDisponivel(inicio, fim)
      PS->>D: cobre(inicio, fim)
      D-->>PS: true ou false
      PS-->>SAg: disponivel
      SAg->>RAg: listarAgendamentos(psicologoId, inicio, fim)
      RAg-->>SAg: agendamentos existentes
      loop para cada agendamento existente
        SAg->>AX: conflitaCom(novo)
        AX-->>SAg: true ou false
      end
    end
    alt horário indisponível ou com conflito
      SAg-->>UI: horário indisponível
      UI-->>ATD: oferece lista de espera
      opt paciente aceita entrar na lista de espera («extend» UC-18)
        ATD->>UI: confirma inclusão na lista de espera
        UI->>SLE: entrar(pacienteId, psicologoId, periodoPreferido)
        SLE->>RLE: salvar(entrada)
        SLE-->>UI: entrada AGUARDANDO criada
      end
    else horário livre
      Note over SAg: novo Agendamento com status SOLICITADO
      SAg->>RAg: salvarAgendamento(novo)
      SAg->>AUD: registrar(AGENDAMENTO_CRIADO, Agendamento, agendamentoId)
      SAg-->>UI: agendamento SOLICITADO
      UI-->>ATD: confirmação da solicitação
    end
  end
```

## Objetivo
Mostrar como o atendente agenda uma consulta e quais verificações a Psicodata faz antes de gravar: o paciente precisa ter vínculo ativo com o psicólogo, o horário precisa estar dentro da disponibilidade e não pode haver conflito com outro agendamento. Quando não há horário, o diagrama mostra como o paciente pode entrar na lista de espera.

## Como ler o diagrama
Os participantes ficam no topo e o tempo corre de cima para baixo. As mensagens são numeradas na ordem em que acontecem. Seta cheia é uma chamada e seta tracejada é o retorno. O bloco `alt` mostra caminhos alternativos (só um deles acontece), `opt` é um trecho que só acontece se a condição for verdadeira, `loop` se repete e as notas explicam o que ocorre dentro de um objeto. O retângulo sombreado marca o trecho incluído de outro caso de uso.

Fluxo:
1. O atendente escolhe paciente, psicólogo e horário, e a `InterfaceWeb` chama `agendar(...)` no `ServicoAgenda` (mensagens 1 e 2).
2. O serviço procura um vínculo ativo entre os dois no `RepositorioVinculo`. **Primeiro `alt` - sem vínculo `ATIVO`:** o agendamento é recusado com o erro "paciente sem vínculo ativo".
3. **Trecho sombreado («include» UC-21):** o serviço busca o psicólogo e pergunta `estaDisponivel(inicio, fim)`. O psicólogo delega a `Disponibilidade.cobre(...)`. Depois o serviço lista os agendamentos do período e, no `loop`, pergunta a cada um se `conflitaCom` o novo.
4. **Segundo `alt` - horário indisponível ou com conflito:** a interface oferece a lista de espera. Se o paciente aceitar (bloco `opt`, «extend» UC-18), o `ServicoListaEspera` cria uma entrada `AGUARDANDO`.
5. **Horário livre:** o novo `Agendamento` é criado com status `SOLICITADO`, salvo no `RepositorioAgenda` e registrado na auditoria como `AGENDAMENTO_CRIADO`. O atendente recebe a confirmação da solicitação.

## Relação com o sistema
- Casos de uso relacionados: UC-11, UC-18, UC-20, UC-21
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoAgenda`, `RepositorioVinculo`, `RepositorioPsicologo`, `Psicologo`, `Disponibilidade`, `RepositorioAgenda`, `Agendamento`, `ServicoListaEspera`, `RepositorioListaEspera`, `ServicoAuditoria`
- Requisitos (RF/RNF/RN): RF03 (agendamentos), RF04 (disponibilidade), RF06 (lista de espera), RF10 (auditoria), RNF04 (confiabilidade), RN03 (disponibilidade profissional), RN04 (conflitos de agenda), RN05 (lista de espera). Códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md).

## Decisões e justificativas
- **O vínculo é verificado primeiro.** Sem vínculo ativo não faz sentido consultar a agenda, então o fluxo termina cedo e evita buscas desnecessárias.
- **A verificação de disponibilidade e conflitos é um caso de uso próprio (UC-21) incluído aqui.** A mesma verificação é reaproveitada em outros pontos, como a confirmação (UC-12), sem duplicar a regra.
- **Cada objeto responde pelo que conhece:** o `Psicologo` sabe se está disponível e delega a `Disponibilidade` a checagem do intervalo, e cada `Agendamento` sabe dizer se conflita com outro. O serviço só coordena.
- **O agendamento nasce como `SOLICITADO`, não `CONFIRMADO`.** A confirmação depende do psicólogo (UC-12), como mostra a [máquina de estados do agendamento](../03-estrutura/estados-agendamento.md).
- **A lista de espera é opcional («extend» UC-18).** Ela só entra quando falta horário e o paciente aceita, por isso aparece dentro de um `opt`.
- **A criação é auditada** (`AGENDAMENTO_CRIADO`) para que se saiba quem agendou e quando.
