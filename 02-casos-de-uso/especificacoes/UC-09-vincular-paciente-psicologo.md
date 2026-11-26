# UC-09 - Vincular paciente a psicólogo
| Campo | Valor |
|---|---|
| ID | UC-09 |
| Módulo | Pacientes |
| Ator principal | ADM (Administrador) |
| Atores secundários | ATD (Atendente) |
| Prioridade | Normal |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-03 |

## Objetivo
Permitir estabelecer ou atualizar o vínculo (Vinculo) entre um Paciente e um Psicologo na plataforma.
## Pré-condições
- O administrador ou atendente está autenticado (UC-01) com permissão para vincular pacientes a psicólogos.
- Os cadastros de paciente e psicólogo existem na base do sistema.
## Pós-condições
- O Vinculo entre Paciente e Psicologo é registrado ou atualizado no RepositorioVinculo.
## Fluxo principal
1. O ator (ADM ou ATD) acessa a funcionalidade de vincular paciente a psicólogo.
2. O sistema apresenta os pacientes e psicólogos disponíveis para seleção.
3. O ator escolhe o Paciente, o Psicologo e confirma a vinculação.
4. O sistema (ServicoCadastros) valida a existência, a situação ativa e a compatibilidade do vínculo.
5. O sistema cria ou atualiza o objeto Vinculo e o salva via RepositorioVinculo.
6. O sistema exibe confirmação de que o vínculo foi realizado.

## Fluxos alternativos
- FA-01 (Atualização ou encerramento de vínculo existente): O ator altera ou encerra um Vinculo já ativo entre paciente e psicólogo, registrando a mudança via RepositorioVinculo.
## Fluxos de exceção
- FE-01 (Seleção incompleta ou vínculo duplicado inválido): Se paciente ou psicólogo não forem selecionados ou se já existir vínculo incompatível, o sistema impede a operação e informa o motivo.
- FE-02 (Paciente ou psicólogo inativo): Se o Paciente ou o Psicologo estiver inativo, o sistema bloqueia a vinculação e notifica o usuário.
- FE-03 (Falha no serviço ou repositório): Se ocorrer erro em ServicoCadastros ou RepositorioVinculo, o sistema informa a falha sem gravar o vínculo.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
- [Objetos - agendamento confirmado](../../03-estrutura/diagrama-objetos.md)
## Classes envolvidas
- `Vinculo`
- `Psicologo`
- `Paciente`
- `ServicoCadastros`
- `RepositorioVinculo`
