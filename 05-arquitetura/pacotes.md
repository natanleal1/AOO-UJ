# Diagrama de pacotes
Notação: UML - Diagrama de pacotes (convenção flowchart)

## Diagrama
```mermaid
flowchart TB
  subgraph apresentacao["«package» apresentacao"]
    direction LR
    ui["InterfaceWeb"]
    api["API REST (controladores)"]
  end

  subgraph aplicacao["«package» aplicacao"]
    direction LR
    sa["ServicoAutenticacao"]
    su["ServicoUsuarios"]
    sp["ServicoPermissoes"]
    sc["ServicoCadastros"]
    sag["ServicoAgenda"]
    sat["ServicoAtendimento"]
    sle["ServicoListaEspera"]
    saud["ServicoAuditoria"]
  end

  subgraph dominio["«package» dominio"]
    direction TB
    subgraph identidade_acesso["«package» identidade_acesso"]
      ia["Usuario, Perfil, Permissao, StatusUsuario<br/>«interface» HashSenha<br/>«interface» RepositorioUsuario, RepositorioPerfil, RepositorioPermissao"]
    end
    subgraph pessoas["«package» pessoas"]
      pe["Psicologo, AreaAtuacao, Paciente, Vinculo, Disponibilidade<br/>StatusPaciente, StatusVinculo, DiaSemana<br/>«interface» RepositorioPsicologo, RepositorioAreaAtuacao, RepositorioPaciente, RepositorioVinculo"]
    end
    subgraph agenda["«package» agenda"]
      ag["Agendamento, StatusAgendamento<br/>«interface» RepositorioAgenda"]
    end
    subgraph atendimento["«package» atendimento"]
      at["Atendimento, AnotacaoAtendimento<br/>«interface» RepositorioAtendimento"]
    end
    subgraph auditoria["«package» auditoria"]
      au["RegistroAuditoria<br/>«interface» RepositorioAuditoria"]
    end
    subgraph inovacao["«package» inovacao"]
      ino["ListaEspera, Notificacao, StatusListaEspera, TipoNotificacao, CanalNotificacao<br/>«interface» ServicoNotificacao<br/>«interface» RepositorioListaEspera, RepositorioNotificacao"]
    end
  end

  subgraph infraestrutura["«package» infraestrutura"]
    direction LR
    subgraph persistencia["«package» persistencia"]
      ip["Implementações MySQL de Repositorio*"]
    end
    subgraph seguranca["«package» seguranca"]
      iseg["Implementação de HashSenha (bcrypt ou Argon2)"]
    end
    subgraph integracao["«package» integracao"]
      ii["NotificacaoEmail"]
    end
  end

  apresentacao -.->|«uses»| aplicacao
  aplicacao -.->|«uses»| dominio
  infraestrutura -.->|«uses» implementa interfaces de repositório, HashSenha e ServicoNotificacao| dominio

  pessoas -.->|«uses»| identidade_acesso
  auditoria -.->|«uses»| identidade_acesso
  atendimento -.->|«uses»| pessoas
  agenda -.->|«uses»| pessoas
  agenda -.->|«uses»| atendimento
  inovacao -.->|«uses»| agenda
  inovacao -.->|«uses»| pessoas
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: - (transversal)
- Classes/componentes envolvidos: `apresentacao`, `aplicacao`, `dominio`, `infraestrutura`, `HashSenha`, `ServicoNotificacao`, `NotificacaoEmail`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
