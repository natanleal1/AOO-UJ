# Psicodata - Plataforma para Psicólogos (AV3)

> **Atividade acadêmica.** Este repositório contém a modelagem orientada a objetos da **Psicodata**, uma plataforma para psicólogos, desenvolvida como avaliação (AV3) da disciplina de Análise e Modelagem Orientada a Objetos. Todos os dados usados nos exemplos são fictícios.

## Equipe

- Natan Leal
- Edson Damasio
- Mateus Fiuza
- Davi Luis

## Objetivo

O objetivo do projeto é desenvolver a modelagem de uma plataforma que centralize o gerenciamento de psicólogos, pacientes, usuários, agendamentos, consultas/atendimento e estatísticas, permitindo organizar essas informações em um único sistema e definir claramente como seus componentes irão se relacionar.

## Escopo

A plataforma terá como finalidade centralizar o gerenciamento administrativo e profissional de uma organização composta por psicólogos de diferentes áreas de atuação.

## Funcionalidades principais

- **Identidade e acesso:** login, usuários, perfis, permissões, ativação e bloqueio de contas (senhas armazenadas apenas como hash).
- **Administração:** painel, gestão de usuários, profissionais e pacientes, e consulta de auditoria.
- **Psicólogos:** cadastro de profissionais, áreas de atuação e perfil profissional.
- **Pacientes:** cadastro administrativo e vínculo com psicólogos.
- **Agenda:** disponibilidade, agendamento, confirmação e cancelamento de consultas.
- **Atendimento:** registro conceitual e histórico de atendimentos.
- **Inovação:** lista de espera com notificação de vaga por e-mail.

## Estrutura do repositório

| Pasta | Conteúdo |
|---|---|
| [00-catalogo](00-catalogo/catalogo.md) | Catálogo de atores, casos de uso, classes, serviços e tabelas |
| [01-requisitos](01-requisitos/) | Diagrama de contexto |
| [02-casos-de-uso](02-casos-de-uso/) | Diagrama de casos de uso e especificações (UC-01 a UC-21) |
| [03-estrutura](03-estrutura/) | Classes de domínio, objetos e máquinas de estados |
| [04-comportamento](04-comportamento/) | Diagramas de sequência, comunicação e atividades |
| [05-arquitetura](05-arquitetura/) | Pacotes, componentes e implantação |
| [06-persistencia](06-persistencia/) | DER, modelo relacional, mapeamento, dicionário de dados e DDL MySQL 8 |
| [08-rastreabilidade](08-rastreabilidade/matriz-rastreabilidade.md) | Matriz de rastreabilidade |
| [scripts](scripts/) | Verificação de consistência entre os artefatos |
| [midia](midia/) | Vídeo do pitch e ícone da Psicodata |
| [docs](docs/) | Avaliação de processos (ISO/IEC 15504), qualidade do produto (ISO/IEC 25010), guia de contribuição e relatório da equipe |

Os diagramas estão em Mermaid, dentro dos próprios arquivos `.md`, e são renderizados pelo GitHub e pelo VS Code.

## Site da Psicodata

O [`index.html`](index.html) (com `style.css` e `script.js`) é um site simples com o **pitch em vídeo** ([`midia/Psicodata-UNIJORGE-pitch.mp4`](midia/Psicodata-UNIJORGE-pitch.mp4)), os 16 diagramas e os documentos de apoio (catálogo, especificações UC-01 a UC-21, modelo relacional, mapeamento classe ↔ tabela, dicionário de dados, DDL, matriz de rastreabilidade, ISO/IEC 15504, ISO/IEC 25010 e guia de contribuição). Ele lê os `.md` direto do repositório, então o texto que a equipe escrever nas seções **Objetivo**, **Como ler o diagrama**, **Relação com o sistema** e **Decisões e justificativas** (e em qualquer outra seção `##` a mais) aparece no site automaticamente; enquanto a seção estiver como `A fazer...`, o site mostra "Descrição em elaboração pela equipe".

O site é estático (só HTML, CSS e JavaScript) e não precisa de instalação. Para publicar, ative o **GitHub Pages** em *Settings → Pages*, com a branch `main` e a pasta `/ (root)`.

Para ver no próprio computador, abra a pasta no VS Code e use a extensão **Live Server** (*Open with Live Server*). Abrir o `index.html` com dois cliques não funciona, porque o navegador bloqueia a leitura dos `.md` fora de um servidor.

## Licença

Este trabalho está licenciado sob a [Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 Internacional (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br). Pode ser copiado e adaptado para fins de estudo e outros usos **não comerciais**, desde que os autores sejam citados e as adaptações sejam distribuídas sob a mesma licença. Veja o arquivo [LICENSE](LICENSE).
