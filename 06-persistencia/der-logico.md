# DER lógico
Notação: Diagrama entidade-relacionamento (pé de galinha)

## Diagrama
```mermaid
erDiagram
  usuario {
    CHAR_36 id PK
    VARCHAR_120 nome
    VARCHAR_160 email UK
    VARCHAR_255 senha_hash
    VARCHAR_10 status
    INT tentativas_falhas
    DATETIME ultimo_login_em
    DATETIME criado_em
  }
  perfil {
    INT id PK
    VARCHAR_60 nome UK
    VARCHAR_255 descricao
  }
  permissao {
    INT id PK
    VARCHAR_80 codigo UK
    VARCHAR_60 recurso
    VARCHAR_30 acao
    VARCHAR_255 descricao
  }
  usuario_perfil {
    CHAR_36 usuario_id PK, FK
    INT perfil_id PK, FK
  }
  perfil_permissao {
    INT perfil_id PK, FK
    INT permissao_id PK, FK
  }
  psicologo {
    CHAR_36 usuario_id PK, FK
    VARCHAR_30 registro_profissional UK
    VARCHAR_2000 apresentacao
  }
  area_atuacao {
    INT id PK
    VARCHAR_80 nome UK
    VARCHAR_255 descricao
  }
  psicologo_area_atuacao {
    CHAR_36 psicologo_id PK, FK
    INT area_atuacao_id PK, FK
  }
  paciente {
    CHAR_36 id PK
    VARCHAR_120 nome
    VARCHAR_160 email
    VARCHAR_20 telefone
    DATE data_nascimento
    VARCHAR_10 status
    CHAR_36 usuario_id FK, UK
  }
  vinculo {
    CHAR_36 id PK
    CHAR_36 psicologo_id FK
    CHAR_36 paciente_id FK
    DATE data_inicio
    DATE data_fim
    VARCHAR_10 status
  }
  disponibilidade {
    INT id PK
    CHAR_36 psicologo_id FK
    VARCHAR_3 dia_semana
    TIME hora_inicio
    TIME hora_fim
    DATE vigente_de
    DATE vigente_ate
  }
  agendamento {
    CHAR_36 id PK
    CHAR_36 psicologo_id FK
    CHAR_36 paciente_id FK
    DATETIME inicio
    DATETIME fim
    VARCHAR_10 status
    VARCHAR_255 motivo_cancelamento
    DATETIME criado_em
  }
  atendimento {
    CHAR_36 id PK
    CHAR_36 agendamento_id FK, UK
    DATETIME realizado_em
    INT duracao_min
    VARCHAR_1000 resumo_conceitual
  }
  anotacao_atendimento {
    CHAR_36 id PK
    CHAR_36 atendimento_id FK
    CHAR_36 psicologo_id FK
    TEXT texto
    BOOLEAN sigilosa
    DATETIME criada_em
  }
  registro_auditoria {
    CHAR_36 id PK
    CHAR_36 usuario_id FK
    VARCHAR_60 acao
    VARCHAR_60 entidade
    VARCHAR_64 entidade_id
    VARCHAR_1000 detalhe
    VARCHAR_45 origem_ip
    DATETIME ocorrido_em
  }
  lista_espera {
    CHAR_36 id PK
    CHAR_36 paciente_id FK
    CHAR_36 psicologo_id FK
    VARCHAR_60 periodo_preferido
    VARCHAR_10 status
    DATETIME criada_em
  }
  notificacao {
    CHAR_36 id PK
    CHAR_36 paciente_id FK
    CHAR_36 agendamento_id FK
    VARCHAR_20 tipo
    VARCHAR_10 canal
    VARCHAR_1000 mensagem
    DATETIME enviada_em
    BOOLEAN entregue
  }
  usuario ||--o{ usuario_perfil : "possui"
  perfil ||--o{ usuario_perfil : "atribuido a"
  perfil ||--o{ perfil_permissao : "concede"
  permissao ||--o{ perfil_permissao : "concedida em"
  usuario ||--o| psicologo : "especializa"
  psicologo ||--o{ psicologo_area_atuacao : "atua em"
  area_atuacao ||--o{ psicologo_area_atuacao : "agrupa"
  usuario |o--o| paciente : "acesso proprio"
  psicologo ||--o{ vinculo : "atende"
  paciente ||--o{ vinculo : "e atendido"
  psicologo ||--o{ disponibilidade : "define"
  psicologo ||--o{ agendamento : "atende"
  paciente ||--o{ agendamento : "participa"
  agendamento ||--o| atendimento : "gera"
  atendimento ||--o{ anotacao_atendimento : "historico"
  psicologo ||--o{ anotacao_atendimento : "escreve"
  usuario |o--o{ registro_auditoria : "executa"
  paciente ||--o{ lista_espera : "aguarda"
  psicologo ||--o{ lista_espera : "vaga com"
  paciente ||--o{ notificacao : "destinatario"
  agendamento |o--o{ notificacao : "dispara"
```


## Objetivo
A modelagem de persistência representa o
modelo relacional normalizado da plataforma de Psicologia, mapeando as 17
entidades conceituais do projeto para tabelas relacionais estruturadas no MySQL
8. Definindo as chaves primárias, chaves estrangeiras, restrições de unicidade,
restrições de preenchimento obrigatório (NOT
NULL) e as cardinalidades necessárias para
assegurar a integridade referencial, a segurança de dados e a consistência
transacional das operações executadas por administradores, psicólogos e
pacientes.

## Como ler o diagrama
- A
leitura do modelo relacional diagrama de entidade-relacionamento lógico da
plataforma deve ser realizada observando a estrutura e as relações entre as
tabelas do banco de dados.

- Cada
retângulo representa uma tabela relacional de uma entidade armazenada, onde no
topo dela fica o nome e uma descrição curta do que ela guarda. São armazenadas
no mesmo grupo/tabelas entidades da mesma instância, cada uma em uma linha, e é
composta por colunas que apresentam seus valores de atributos específicos,
identificando colunas de preenchimento obrigatório e valores únicos. As tabelas
se relacionam quando chaves secundarias (FK) buscarem chaves primárias
(PK) de mesmo valor. Assim a tabela que tem a FK é a que aponta para a
outra tabela.

- Já
as cores ajudam a separar os assuntos. As tabelas em vermelho
tratam de segurança e acesso, com o controle por perfis e permissões, o
catálogo de áreas de atuação e a auditoria. As em azul tratam
de pessoas e vínculos: psicólogo, paciente e vínculo. As em verde
tratam de agenda e atendimento. E as em laranja tratam da
lista de espera e das notificações.

- O
rótulo sobre a linha diz o sentido da relação. Nas pontas das linhas está a
cardinalidade o traço simples significa "um", e o símbolo com os três
traços, significa "muitos". Isso mostra as regras de multiplicidade 1
para 1, 1 para muitos ou muitos para muitos, sendo que associações de muitos
para muitos são resolvidas por meio de tabelas associativas dedicadas, tais
como usuario_perfil, perfil_permissao
e psicologo_area_atuacao,
que são são as tabelas intermediárias. Elas existem para resolver relações de
muitos para muitos, e por isso têm duas FKs que juntas formam a chave primária.

- No
bloco de acesso e permissões, o usuário possui perfis por meio
da tabela intermediária, e cada perfil concede permissões, também por uma
tabela intermediária. A leitura é em cadeia: usuário, perfil e permissão. É
assim que o sistema decide o que cada pessoa pode fazer.

- No
bloco de pessoas, psicólogo e paciente especializam o usuário,
porque cada um guarda o identificador do usuário e acrescenta seus dados
próprios. No caso do paciente, esse vínculo com o usuário é opcional, já que
ele pode ser cadastrado sem ter acesso à plataforma. O psicólogo ainda se
relaciona com as áreas de atuação, e essa relação é de muitos para muitos.

- No
bloco de agenda e atendimento, o psicólogo define sua
disponibilidade, que é a agenda padrão com dia da semana e horários. O
agendamento é a consulta em si, e liga psicólogo e paciente. Dele nasce o
atendimento, que é o prontuário clínico, e o atendimento gera as anotações com
o texto das notas.

- No
bloco de lista de espera e notificações, a lista de espera
registra o paciente que aguarda vaga com um psicólogo. Já a notificação é
disparada a partir de um agendamento e tem um paciente como destinatário, com
tipo, canal, mensagem e data de envio.

- Por
fim, a auditoria. O registro de auditoria guarda quem fez a
ação, qual foi a ação, em qual tabela e em qual registro, quando aconteceu e
quais eram os dados antigos e novos. Por isso ela se liga ao usuário.

## Relação com o sistema
- Casos de uso relacionados:
- Classes/componentes envolvidos:
- Requisitos (RF/RNF/RN):

Requisitos Funcionais (RF): 
- RF01 – Gerenciamento de usuários: Permissões demonstradas nas tabelas usuario,perfil, permissao,usuario_perfil e perfil_permissao.
- RF02 – Gerenciamento de pacientes: Persistido na tabela paciente
e na tabela associativa de vínculos clínicos vinculo.
- RF03 – Gerenciamento de agendamentos: Relação descrita na tabela agendamento,
estruturando o ciclo de vida e horários das consultas.
- RF04 – Controle de disponibilidade: Controlado na tabela disponibilidade,
registrando os horários padrão de atendimento definidos pelos psicólogos.
- RF05 – Confirmação e cancelamento: Suportado pelas colunas de status nas
tabelas de agendamento e vinculo,
incluindo o registro de justificativas de cancelamento.
- RF06 – Lista de espera: Armazenado na tabela lista_espera,
gerenciando os pacientes que aguardam a disponibilidade de vagas.
- RF07 – Consulta de informações: Feito por meio de consultas
relacionais e chaves estrangeiras nas tabelas de usuario,paciente, agendamento
e atendimento.
- RF08 – Registro de atendimentos: Guardado na tabela atendimento
e na tabela de anotações sigilosas restritas por psicólogo na anotacao_atendimento.
- RF09 – Envio de notificações: Aplicado na tabela notificacao,
armazenando o histórico de avisos, lembretes e mensagens enviadas aos
pacientes.
- RF10 – Auditoria: Persistido de forma imutável na tabela registro_auditoria,
registrando as ações administrativas e operacionais no banco de dados.

Requisitos Não Funcionais (RNF): 
- RNF06 – Integridade Referencial: O banco de dados relacional deve
garantir restrições rígidas de integridade por meio de chaves estrangeiras com
regras de exclusão estruturadas (ON DELETE
RESTRICT para dados críticos e ON
DELETE CASCADE para composições dependentes).
- RNF07 – Proteção de Credenciais: As credenciais de acesso dos usuários
devem ser persistidas estritamente sob a forma de hash criptográfico seguro na
coluna senha_hash, vedando
qualquer armazenamento em texto puro.
- RNF08 – Imutabilidade da Auditoria: Os registros da tabela registro_auditoria
devem ser protegidos estruturalmente, via triggers de banco de dados, contra
alterações ou remoções indevidas, assegurando a confiabilidade e
rastreabilidade jurídica.
- RNF09 – Otimização de Consultas: O banco de dados deve contar com
índices estruturados nas colunas de maior volumetria e uso frequente, como
chaves estrangeiras, status e datas de início e fim, para garantir a
performance transacional.

Regras de Negócio (RN):
- RN07 – Restrição de Domínio de Status: Os campos de status nas tabelas usuario,paciente, vinculo,agendamento, lista_espera
devem ser validados estritamente no SGBD por meio de restrições CHECK
para impedir estados inválidos na base de dados.
- RN08 – Consistência Temporal: As datas e horários de agendamento,
disponibilidade e vigência devem obedecer a restrições lógicas de consistência
temporal como horários finais superiores aos iniciais.
- RN09 – Unicidade de Identificadores e Cadastros: O sistema deve garantir a unicidade
de e-mails de usuários, códigos de permissão, nomes de perfis e registros
profissionais de psicólogos por meio de restrições de chave única (UNIQUE).

## Decisões e justificativas
- Integridade
Referencial Estrita:
Todas as relações contam com restrições de chave estrangeira (FK),
impedindo a existência de registros órfãos ou inconsistentes na base de dados
relacional.

- Estratégia
de Herança: A herança
entre a superclasse usuario e a
subclasse psicologo foi implementada
por compartilhamento de chave primária, otimizando as consultas sem perda de
desempenho.

- Segurança
e Proteção de Dados:
Uso rigoroso de restrições NOT NULL
em campos obrigatórios, UNIQUE
em e-mails e registros profissionais, armazenamento de senhas estritamente em
formato criptografado (senha_hash), e
suporte ao sigilo das anotações clínicas, alinhando a persistência às regras de
negócio e exigências normativas de segurança do projeto.


