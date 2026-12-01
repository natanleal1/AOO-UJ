# UC-17 - Consultar informações próprias
| Campo | Valor |
|---|---|
| ID | UC-17 |
| Módulo | Pacientes |
| Ator principal | PAC (Paciente) |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Mateus Fiuza |
| Requisitos rastreados (RF/RN) | RF07, RN01, RN02 |

## Objetivo
Permitir que o paciente com acesso próprio consulte os seus dados cadastrais, os seus vínculos com psicólogos e os seus agendamentos, sem acesso a dados de outros pacientes nem às anotações clínicas dos atendimentos.

## Pré-condições
- Paciente com usuário de acesso próprio associado ao seu cadastro.
- Usuário autenticado no sistema (UC-01) e com status `ATIVO`.

## Pós-condições
- Nenhum dado é alterado: o caso de uso é apenas de consulta.
- Tentativas de acessar dados de outro paciente ficam registradas na auditoria (UC-20).

## Fluxo principal
1. O paciente acessa a opção "Minhas informações".
2. O sistema identifica o `Paciente` associado ao usuário autenticado.
3. O sistema exibe os dados cadastrais: nome, e-mail, telefone e data de nascimento.
4. O paciente abre a aba de vínculos.
5. O sistema lista os psicólogos com quem o paciente tem vínculo, com status e data de início.
6. O paciente abre a aba de consultas.
7. O sistema lista os agendamentos do paciente, separando os próximos dos anteriores e mostrando data, horário, psicólogo e status.

## Fluxos alternativos
- A1 - Sem agendamentos: no passo 7, o sistema informa que não há consultas e mostra o contato da clínica para agendar.
- A2 - Cancelar uma consulta: no passo 7, o paciente seleciona um agendamento futuro e escolhe cancelar. O fluxo segue pelo UC-13.
- A3 - Vínculo encerrado: no passo 5, vínculos com status `ENCERRADO` aparecem como histórico, com a data de término.

## Fluxos de exceção
- E1 - Usuário sem cadastro de paciente associado: o sistema informa que não há dados de paciente para esse acesso.
- E2 - Tentativa de acessar dados de outro paciente (por exemplo, alterando o endereço da página): o sistema nega o acesso e registra `ACESSO_NEGADO` na auditoria (UC-20).
- E3 - Falha ao carregar os dados: o sistema exibe uma mensagem de erro e permite tentar novamente.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Contexto](../../01-requisitos/diagrama-contexto.md)
## Classes envolvidas
- `Paciente`
- `Usuario`
- `Agendamento`
- `Vinculo`
- `ServicoCadastros`
- `RepositorioPaciente`
