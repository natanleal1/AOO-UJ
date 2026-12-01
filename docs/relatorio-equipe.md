# Relatório da equipe

O que cada membro fez no projeto Psicodata (AV3), com base na divisão do [TAREFAS.md](../TAREFAS.md) e no histórico de commits do [repositório](https://github.com/natanleal1/AOO-UJ).

| Membro | GitHub | Componente | Commits |
|---|---|---|---|
| Natan Leal | [@natanleal1](https://github.com/natanleal1) | Modelagem base, diagramas e site | 15 |
| Edson Damasio | [@EdsonDamasio](https://github.com/EdsonDamasio) | Requisitos e casos de uso | 17 |
| Davi Luis | [@DaviLuisSousaDeJesus](https://github.com/DaviLuisSousaDeJesus) | Estrutura, comportamento e UC-11 a UC-16 | 11 |
| Mateus Fiuza | [@mateusfiuzza](https://github.com/mateusfiuzza) | Arquitetura, persistência e rastreabilidade | 11 |

## Natan Leal

GitHub: [@natanleal1](https://github.com/natanleal1)

- Criou a modelagem orientada a objetos base: os 16 diagramas em Mermaid, o [catálogo de elementos](../00-catalogo/catalogo.md), a estrutura das especificações UC-01 a UC-21, o [dicionário de dados](../06-persistencia/dicionario-de-dados.md), o [DDL MySQL 8](../06-persistencia/schema.sql) e o script de verificação de consistência.
- Exportou as imagens dos diagramas e padronizou a escrita da documentação.
- Desenvolveu este site: leitura automática dos `.md`, zoom nos diagramas, páginas de cada caso de uso e dos documentos de apoio.
- Incluiu o vídeo do pitch e a identidade visual da Psicodata (logo, cores e favicon).
- Adicionou ao site o link do repositório, este relatório da equipe, a versão em inglês da interface e a licença CC BY-NC-SA 4.0.
- Escreveu os textos dos [diagramas de sequência](../04-comportamento/sequencia-UC-01-autenticar.md) (UC-01, UC-04, UC-11 e UC-13).
- Escreveu as especificações [UC-17](../02-casos-de-uso/especificacoes/UC-17-consultar-informacoes-proprias.md) a [UC-21](../02-casos-de-uso/especificacoes/UC-21-verificar-disponibilidade-conflitos.md), os textos do [diagrama de atividades](../04-comportamento/atividades-agendamento.md) e completou os requisitos rastreados das UC-11 a UC-16 e dos diagramas de classes e de objetos.
- Escreveu a avaliação de processos pela [ISO/IEC 15504](ISO-15504.md), o modelo de qualidade do produto pela [ISO/IEC 25010](ISO-25010.md) e o [guia de contribuição](CONTRIBUICOES.md).
- Escreveu o README e o TAREFAS.md com a divisão das tarefas da equipe.

## Edson Damasio

GitHub: [@EdsonDamasio](https://github.com/EdsonDamasio)

- Escreveu os textos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md): objetivos, requisitos, papéis dos usuários e regras de negócio.
- Escreveu os textos do [diagrama de casos de uso](../02-casos-de-uso/diagrama-casos-de-uso.md), com as descrições e os requisitos de cada caso de uso.
- Detalhou as especificações [UC-01](../02-casos-de-uso/especificacoes/UC-01-autenticar-usuario.md) a [UC-10](../02-casos-de-uso/especificacoes/UC-10-definir-disponibilidade.md): identidade e acesso, administração, psicólogos, pacientes e disponibilidade.

## Davi Luis

GitHub: [@DaviLuisSousaDeJesus](https://github.com/DaviLuisSousaDeJesus)

- Escreveu os textos dos diagramas de estrutura: [classes de domínio](../03-estrutura/classes-dominio.md), [objetos](../03-estrutura/diagrama-objetos.md), [estados do agendamento](../03-estrutura/estados-agendamento.md) e [estados do usuário](../03-estrutura/estados-usuario.md).
- Documentou o [diagrama de comunicação](../04-comportamento/comunicacao-cancelamento-lista-espera.md) do cancelamento com lista de espera.
- Detalhou as especificações [UC-11](../02-casos-de-uso/especificacoes/UC-11-agendar-consulta.md) a [UC-16](../02-casos-de-uso/especificacoes/UC-16-consultar-historico-atendimentos.md): agendamento, confirmação, cancelamento, agenda, registro e histórico de atendimentos.

## Mateus Fiuza

GitHub: [@mateusfiuzza](https://github.com/mateusfiuzza)

- Escreveu os textos dos diagramas de arquitetura: [pacotes](../05-arquitetura/pacotes.md), [componentes](../05-arquitetura/componentes.md) e [implantação](../05-arquitetura/implantacao.md), incluindo os requisitos e as regras de negócio da implantação.
- Detalhou a persistência: [DER lógico](../06-persistencia/der-logico.md), [modelo relacional](../06-persistencia/modelo-relacional.md) e as decisões do [mapeamento classe ↔ tabela](../06-persistencia/mapeamento-classe-tabela.md).
- Montou a [matriz de rastreabilidade](../08-rastreabilidade/matriz-rastreabilidade.md) com requisitos e testes.
