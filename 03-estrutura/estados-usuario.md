# Máquina de estados - Usuario
Notação: UML - Diagrama de máquina de estados

## Diagrama
```mermaid
stateDiagram-v2
  direction LR
  [*] --> PENDENTE : ServicoUsuarios.criar() / tentativasFalhas = 0
  PENDENTE --> ATIVO : ativar() [e-mail confirmado ou ação do ADM]
  ATIVO --> ATIVO : autenticar(senha) [senha válida] / tentativasFalhas = 0 e ultimoLoginEm = agora
  ATIVO --> ATIVO : autenticar(senha) [senha inválida e tentativasFalhas + 1 menor que N] / tentativasFalhas = tentativasFalhas + 1
  ATIVO --> BLOQUEADO : autenticar(senha) [senha inválida e tentativasFalhas + 1 igual a N] / bloquear()
  ATIVO --> BLOQUEADO : bloquear() [ação do ADM]
  BLOQUEADO --> ATIVO : ativar() [ação do ADM] / tentativasFalhas = 0
  PENDENTE --> INATIVO : inativar()
  ATIVO --> INATIVO : inativar()
  BLOQUEADO --> INATIVO : inativar()
  INATIVO --> ATIVO : ativar() [reativação pelo ADM]
  note right of INATIVO : exclusão lógica, o registro é mantido
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-01, UC-03, UC-06
- Classes/componentes envolvidos: `Usuario`, `StatusUsuario`, `ServicoUsuarios`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
