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
Mostrar uma instância concreta do modelo de domínio em um instante específico: um agendamento já confirmado, com todos os objetos envolvidos e seus valores reais. O diagrama valida o diagrama de classes com um exemplo e ajuda a entender, com dados fictícios, como os objetos se relacionam quando o fluxo de agendamento termina com sucesso.

## Como ler o diagrama
Cada caixa é um objeto no formato nome : Classe (por exemplo, ag1 : Agendamento), seguido dos valores atuais dos atributos. As linhas representam vínculos entre objetos, com o rótulo do papel (possui, participa, atende, é atendido, define, atua em, concede).
Cenário retratado: o atendente atd1 (perfil ATENDENTE) é responsável pela operação. O paciente pac1 e a psicóloga psi1 estão ligados pelo vínculo vin1 (ATIVO). A psicóloga define a disponibilidade disp1 (segundas-feiras, das 13h às 18h) e atua na área de Clínica. O agendamento ag1, de 07/12/2026 das 14h00 às 14h50, está com status CONFIRMADO e sem motivo de cancelamento. O perfil PSICOLOGO concede a permissão AGENDA_CONFIRMAR (recurso agendamento, ação confirmar), que habilita a confirmação.


## Relação com o sistema
•	Casos de uso relacionados: UC-09, UC-10, UC-11, UC-12.
•	Classes/componentes envolvidos: Psicologo, Usuario, Perfil, Permissao, AreaAtuacao, Paciente, Vinculo, Disponibilidade, Agendamento.
•	Requisitos funcionais: confirmação de agendamento pelo psicólogo; consulta de disponibilidade; manutenção de vínculo entre paciente e psicólogo.
•	Requisitos não funcionais: os dados do exemplo são fictícios e a senha aparece apenas como hash.
•	Regras de negócio: o horário confirmado deve estar contido na disponibilidade vigente do psicólogo, o vínculo deve estar ATIVO e somente perfis com a permissão AGENDA_CONFIRMAR podem confirmar.

- Casos de uso relacionados: UC-09, UC-10, UC-11, UC-12
- Classes/componentes envolvidos: `Psicologo`, `Usuario`, `Perfil`, `Permissao`, `AreaAtuacao`, `Paciente`, `Vinculo`, `Disponibilidade`, `Agendamento`
- Requisitos (RF/RNF/RN): RF02 (pacientes e vínculos), RF03 (agendamentos), RF04 (disponibilidade), RF05 (confirmação), RNF02 (privacidade), RN01 (controle de permissões), RN03 (disponibilidade profissional), RN04 (conflitos de agenda). Códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md).

## Decisões e justificativas
•	Foi escolhido o cenário de agendamento confirmado por ser o estado em que todos os objetos relevantes (vínculo, disponibilidade, permissão) estão presentes e coerentes entre si.
•	O horário do agendamento (14h00 às 14h50) está dentro da janela da disponibilidade (13h00 às 18h00, segunda-feira) e dentro da vigência (01/11/2026 a 31/12/2026), o que demonstra a regra de cobertura de horário.
•	A permissão AGENDA_CONFIRMAR aparece ligada ao perfil PSICOLOGO para evidenciar que a confirmação é controlada por perfil, e não por usuário individual.
•	Todos os dados são fictícios (nomes, e-mails, telefone e registro profissional), para que o diagrama possa ser compartilhado sem expor informações pessoais.

