# UC-08 - Gerenciar pacientes
| Campo | Valor |
|---|---|
| ID | UC-08 |
| Módulo | Pacientes |
| Ator principal | ADM (Administrador) |
| Atores secundários | ATD (Atendente) |
| Prioridade | Normal |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-03 |

## Objetivo
Permitir cadastrar, consultar e atualizar os dados cadastrais de Paciente na plataforma.
## Pré-condições
- O administrador ou atendente está autenticado (UC-01) com permissão para gerenciar pacientes.
## Pós-condições
- Os dados do Paciente são criados ou atualizados no RepositorioPaciente.
## Fluxo principal
1. O ator (ADM ou ATD) acessa o módulo de gerenciamento de pacientes.
2. O sistema consulta os cadastros existentes via RepositorioPaciente e exibe a lista ou opção de novo cadastro.
3. O ator cadastra um novo Paciente ou seleciona um cadastro existente para atualizar informações.
4. O sistema (ServicoCadastros) valida os dados obrigatórios e a consistência do cadastro.
5. O sistema persiste o Paciente no RepositorioPaciente.
6. O sistema exibe confirmação da operação.

## Fluxos alternativos
- FA-01 (Busca por paciente): O ator pesquisa um paciente específico por nome ou identificador para visualizar ou editar seu cadastro.
## Fluxos de exceção
- FE-01 (Dados inválidos ou duplicidade): Se houver campos obrigatórios faltando, formato inválido ou duplicidade de registro, o sistema bloqueia a gravação e exibe mensagem de erro.
- FE-02 (Falha no serviço ou repositório): Se ocorrer erro em ServicoCadastros ou RepositorioPaciente, o sistema informa a falha e não conclui a operação.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
## Classes envolvidas
- `Paciente`
- `ServicoCadastros`
- `RepositorioPaciente`
