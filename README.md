# task-api

API REST de gerenciamento de tarefas construída com Node.js e Express, desenvolvida como projeto de exemplo para demonstrar o uso do **GitHub Actions** em um fluxo de desenvolvimento real.

## Sobre o projeto

Este repositório foi criado com fins didáticos para ilustrar como o GitHub Actions pode automatizar etapas do ciclo de desenvolvimento de software. A aplicação em si é uma API simples de tarefas (to-do), mas o foco está nos workflows de automação configurados.
O projeto foi desenvolvido para a disciplina de Gestão de Configuração de Software do curso Bacharelado em Engenharia de Software do IFSP campus São Carlos.

## Recursos do GitHub Actions demonstrados

### CI — Integração Contínua (`ci.yml`)
Disparado automaticamente em todo push e pull request para a branch `main`.

- Instala as dependências
- Executa o lint do código
- Roda os testes automatizados com Jest
- Gera relatório de cobertura de código e envia ao Codecov
- Bloqueia o merge caso algum teste falhe ou a cobertura caia abaixo do mínimo configurado

### Release automático (`release.yml`)
Disparado ao criar uma tag no formato `v*.*.*` (ex: `v1.0.0`).

- Roda os testes antes de publicar
- Cria uma GitHub Release automaticamente
- Gera o changelog com base nos commits desde a última tag

## Tecnologias

- **Node.js** + **Express** — servidor da API
- **Jest** + **Supertest** — testes automatizados
- **Codecov** — relatório de cobertura de código
- **GitHub Actions** — automação de CI/CD

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/tasks` | Lista todas as tarefas |
| POST | `/tasks` | Cria uma nova tarefa |
| PATCH | `/tasks/:id` | Marca uma tarefa como concluída |
| DELETE | `/tasks/:id` | Remove uma tarefa |

## Como rodar localmente
```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Rodar os testes
npm test
```

## Como acionar o release
```bash
git tag v1.0.0
git push origin v1.0.0
```

O workflow `release.yml` será disparado automaticamente e a release aparecerá na aba **Releases** do repositório.
