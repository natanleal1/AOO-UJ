# Diagrama de implantação
Notação: UML - Diagrama de implantação (convenção flowchart)

## Diagrama
```mermaid
flowchart LR
  subgraph NAV["«device» Navegador do usuário"]
    a1["«artifact» Interface Web (HTML, CSS, JS)"]
  end

  subgraph SRV["«execution environment» Servidor de aplicação"]
    a2["«artifact» plataforma-api<br/>API REST + aplicacao + dominio + infraestrutura"]
  end

  subgraph DBN["«database» MySQL 8"]
    a3["«artifact» schema.sql<br/>17 tabelas"]
  end

  subgraph EXT["«external» Servidor SMTP"]
    a4["provedor de e-mail"]
  end

  NAV ---|HTTPS| SRV
  SRV ---|TCP 3306| DBN
  SRV ---|SMTP| EXT
```

## Objetivo
A fazer...

## Como ler o diagrama
A fazer...

## Relação com o sistema
- Casos de uso relacionados: UC-19
- Classes/componentes envolvidos: `Navegador do usuário`, `Servidor de aplicação`, `MySQL 8`, `Servidor SMTP`
- Requisitos (RF/RNF/RN): A fazer...

## Decisões e justificativas
A fazer...
