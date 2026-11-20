# Sequência — UC-11 Agendar consulta
Notação: UML — Diagrama de sequência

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
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-11, UC-18, UC-20, UC-21
- Classes/componentes envolvidos: `InterfaceWeb`, `ServicoAgenda`, `RepositorioVinculo`, `RepositorioPsicologo`, `Psicologo`, `Disponibilidade`, `RepositorioAgenda`, `Agendamento`, `ServicoListaEspera`, `RepositorioListaEspera`, `ServicoAuditoria`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
