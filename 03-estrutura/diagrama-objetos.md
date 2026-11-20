# Diagrama de objetos - agendamento confirmado
Notação: UML - Diagrama de objetos (convenção classDiagram)

## Diagrama
```mermaid
classDiagram
  direction LR
  class psi1["psi1 : Psicologo"] {
    id = 7c1e0a52-0000-4000-8000-000000000001
    nome = Dra. Ana Exemplo
    email = ana.exemplo@exemplo.test
    senhaHash = hash-bcrypt-ficticio
    status = ATIVO
    tentativasFalhas = 0
    registroProfissional = CRP-00/000000
    apresentacao = Psicologa clinica ficticia
  }
  class perfPsi["perfPsi : Perfil"] {
    id = 2
    nome = PSICOLOGO
    descricao = Acesso de psicologo
  }
  class perm1["perm1 : Permissao"] {
    id = 15
    codigo = AGENDA_CONFIRMAR
    recurso = agendamento
    acao = confirmar
  }
  class atd1["atd1 : Usuario"] {
    id = 7c1e0a52-0000-4000-8000-000000000002
    nome = Bruno Atendente
    email = bruno.atd@exemplo.test
    senhaHash = hash-bcrypt-ficticio
    status = ATIVO
    tentativasFalhas = 0
  }
  class perfAtd["perfAtd : Perfil"] {
    id = 3
    nome = ATENDENTE
    descricao = Acesso de atendente
  }
  class area1["area1 : AreaAtuacao"] {
    id = 1
    nome = Clinica
  }
  class pac1["pac1 : Paciente"] {
    id = 9a3f0000-0000-4000-8000-000000000010
    nome = Paciente Ficticio Um
    email = paciente1@exemplo.test
    telefone = 00 00000-0000
    dataNascimento = 1990-01-01
    status = ATIVO
  }
  class vin1["vin1 : Vinculo"] {
    id = 5b2d0000-0000-4000-8000-000000000020
    dataInicio = 2026-11-02
    dataFim = nulo
    status = ATIVO
  }
  class disp1["disp1 : Disponibilidade"] {
    id = 31
    diaSemana = SEG
    horaInicio = 13h00
    horaFim = 18h00
    vigenteDe = 2026-11-01
    vigenteAte = 2026-12-31
  }
  class ag1["ag1 : Agendamento"] {
    id = 6e4c0000-0000-4000-8000-000000000030
    inicio = 2026-12-07 14h00
    fim = 2026-12-07 14h50
    status = CONFIRMADO
    motivoCancelamento = nulo
    criadoEm = 2026-11-20 09h15
  }

  psi1 -- perfPsi : possui
  perfPsi -- perm1 : concede
  atd1 -- perfAtd : possui
  psi1 -- area1 : atua em
  psi1 -- vin1 : atende
  pac1 -- vin1 : e atendido
  psi1 -- disp1 : define
  psi1 -- ag1 : atende
  pac1 -- ag1 : participa
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-09, UC-10, UC-11, UC-12
- Classes/componentes envolvidos: `Psicologo`, `Usuario`, `Perfil`, `Permissao`, `AreaAtuacao`, `Paciente`, `Vinculo`, `Disponibilidade`, `Agendamento`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
