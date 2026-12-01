# Como contribuir

Guia para quem vai editar a modelagem da Psicodata. Segui-lo mantém os artefatos coerentes entre si e faz o site mostrar tudo corretamente. O que cada membro já fez está no [relatório da equipe](relatorio-equipe.md).

## Antes de começar

1. Atualize a sua cópia: `git pull`.
2. Veja no [TAREFAS.md](../TAREFAS.md) qual é a sua parte, para não editar o mesmo arquivo que outra pessoa ao mesmo tempo.
3. Consulte o [catálogo](../00-catalogo/catalogo.md): todo ator, caso de uso, classe, serviço e tabela citado deve existir lá com o mesmo nome.

## Regras dos arquivos

- **Diagramas:** cada diagrama é um único `.md` com o bloco ```` ```mermaid ```` e as seções de texto. Edite o Mermaid direto no arquivo.
- **Não renomeie os títulos das seções** (`## Objetivo`, `## Como ler o diagrama`, `## Relação com o sistema` e `## Decisões e justificativas`). O site usa esses títulos para montar as páginas. Uma seção `##` nova, com outro título, também aparece no site.
- **Texto pendente:** escreva exatamente `A fazer...`. O site mostra "Descrição em elaboração pela equipe" e conta a especificação como pendente.
- **Nomes:** classes, serviços e repositórios em PascalCase sem acento (`ListaEspera`), operações e atributos em camelCase (`notificarVaga`), tabelas e colunas em snake_case (`lista_espera`).
- **Requisitos:** use os códigos do [diagrama de contexto](../01-requisitos/diagrama-contexto.md) (RF, RNF e RN).
- **Listas:** use `-` no início da linha, e não `•`. Ao colar do Word ou do Google Docs, confira se as frases não ficaram quebradas no meio.
- **Links entre documentos:** use caminhos relativos, como `../03-estrutura/classes-dominio.md`. O site transforma esses links em links para as páginas dele.

## Conferindo no site

Abra a pasta no VS Code e use **Live Server** (*Open with Live Server*). O site lê os `.md` direto, então basta recarregar a página para ver o texto novo. Confira se:

- o diagrama aparece sem erro de renderização;
- nenhuma seção ficou vazia sem querer;
- os links levam para a página certa.

## Commits

- Faça um commit por assunto. Por exemplo, um commit para os textos dos diagramas de sequência e outro para uma especificação de caso de uso.
- Escreva a mensagem no presente e em português, dizendo o que o commit faz: `Escreve os textos dos diagramas de sequência`, `Atualiza a especificação do UC-12`.
- Antes de enviar, rode `git pull` de novo para receber o que os colegas mandaram e depois `git push`.

## Licença

Ao contribuir, você concorda que a sua contribuição seja distribuída sob a licença do projeto, [CC BY-NC-SA 4.0](../LICENSE).
