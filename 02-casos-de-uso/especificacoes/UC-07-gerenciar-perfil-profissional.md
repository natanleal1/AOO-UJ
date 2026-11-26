# UC-07 - Gerenciar perfil profissional
| Campo | Valor |
|---|---|
| ID | UC-07 |
| Módulo | Psicólogos |
| Ator principal | PSI (Psicólogo) |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-03, RN-05 |

## Objetivo
Permitir que o psicólogo visualize e atualize as informações do seu próprio perfil profissional na plataforma.
## Pré-condições
- O psicólogo está autenticado (UC-01) e possui cadastro ativo de Psicologo.
## Pós-condições
- As informações do perfil profissional do Psicologo são atualizadas no RepositorioPsicologo.
## Fluxo principal
1. O psicólogo acessa a opção de gerenciar perfil profissional.
2. O sistema (ServicoCadastros) busca os dados atuais do Psicologo e as áreas de atuação disponíveis via RepositorioPsicologo.
3. O sistema exibe os dados do perfil profissional ao psicólogo.
4. O psicólogo edita as informações permitidas do seu perfil (como apresentação, abordagem ou áreas de atuação habilitadas) e confirma.
5. O sistema valida os dados e atualiza o registro em RepositorioPsicologo.
6. O sistema exibe confirmação de que o perfil foi atualizado.

## Fluxos alternativos
- FA-01 (Apenas visualização): O psicólogo consulta seu perfil profissional e sai da tela sem realizar alterações.
## Fluxos de exceção
- FE-01 (Dados inválidos ou campos obrigatórios vazios): Se alguma informação editada for inválida ou obrigatória e não preenchida, o sistema impede a atualização e solicita correção.
- FE-02 (Falha no serviço ou repositório): Se ocorrer erro em ServicoCadastros ou RepositorioPsicologo, o sistema informa a falha e mantém os dados anteriores.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
## Classes envolvidas
- `Psicologo`
- `AreaAtuacao`
- `ServicoCadastros`
- `RepositorioPsicologo`
