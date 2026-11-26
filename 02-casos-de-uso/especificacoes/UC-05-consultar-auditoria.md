# UC-05 - Consultar auditoria
| Campo | Valor |
|---|---|
| ID | UC-05 |
| Módulo | Administração |
| Ator principal | ADM (Administrador) |
| Atores secundários | - |
| Prioridade | Normal |
| Responsável | Edson Damasio Santos |
| Requisitos rastreados (RF/RN) | RF-02, RNF-02 |

## Objetivo
Permitir ao administrador consultar e filtrar os registros de auditoria gerados pela plataforma.
## Pré-condições
- O administrador está autenticado (UC-01) com permissão para consultar auditoria.
## Pós-condições
- Os registros correspondentes aos critérios informados são exibidos ao administrador sem alterar os dados auditados.
## Fluxo principal
1. O administrador acessa a consulta de auditoria.
2. O sistema exibe os filtros disponíveis (como usuário, funcionalidade, data/período ou tipo de evento).
3. O administrador define os filtros desejados e solicita a busca.
4. O sistema (ServicoAuditoria) recupera os registros de RegistroAuditoria por meio de RepositorioAuditoria.
5. O sistema apresenta a lista de eventos encontrados.

## Fluxos alternativos
- FA-01 (Consulta sem filtros específicos): O administrador solicita a listagem geral recente sem aplicar filtros restritivos, e o sistema exibe os registros mais recentes disponíveis.
## Fluxos de exceção
- FE-01 (Nenhum registro encontrado): Se não houver ocorrências para os filtros informados, o sistema exibe aviso informando que não foram encontrados registros.
- FE-02 (Filtros inválidos): Se o intervalo de datas ou parâmetros de busca forem inválidos, o sistema solicita a correção antes de consultar.
- FE-03 (Falha na consulta): Se ServicoAuditoria ou RepositorioAuditoria apresentarem indisponibilidade, o sistema informa erro na leitura dos logs.


## Diagramas relacionados
- [Casos de uso](../diagrama-casos-de-uso.md)
## Classes envolvidas
- `RegistroAuditoria`
- `ServicoAuditoria`
- `RepositorioAuditoria`
