# project-manager-api
Desafio 1 - Estagio FellowShip

Aqui está o **`README.md`** pronto para colar na raiz do repositório. Ele já reflete exatamente o que você implementou (Node 24, MongoDB 7, seed automático de 8 usuários e 10 tarefas, arquitetura em camadas, todas as rotas e a collection do Postman):

```markdown
# Project Manager API

API REST desenvolvida em **NestJS** e **MongoDB** para gerenciamento de projetos no formato Kanban, contemplando cadastro de membros, ciclo de vida de tarefas e ações específicas do quadro (movimentação de coluna, atualização de progresso e gestão de participantes).

O ambiente é totalmente conteinerizado via **Docker Compose** com *seed* automático na primeira inicialização, permitindo avaliação imediata sem configuração manual de banco de dados.

---

## Stack e Ferramentas

- **Runtime:** Node.js 24 (Alpine no container)
- **Framework:** NestJS + TypeScript
- **Banco de Dados:** MongoDB 7 + Mongoose
- **Validação:** `class-validator`, `class-transformer` e `ValidationPipe` global
- **Infraestrutura:** Docker (multi-stage build) e Docker Compose com `healthcheck`
- **Testes de API:** Postman (collection automatizada com 27 cenários / 34 requisições)

---

## Arquitetura e Estrutura de Pastas

A aplicação segue uma arquitetura em camadas (`Controller → Service → Repository → Schema`), isolando validação de entrada, regras de negócio e acesso a dados:

```text
src/
├── common/
│   ├── filters/
│   │   └── mongo-exception.filter.ts   # Traduz erro de chave duplicada (11000) em 409 Conflict
│   └── pipes/
│       └── parse-object-id.pipe.ts     # Valida ObjectId nos parâmetros de rota (400 Bad Request)
├── database/
│   └── seed.ts                         # Seed automático (8 usuários e 10 tarefas) no bootstrap
├── users/
│   ├── dto/                            # CreateUserDto, UpdateUserDto
│   ├── schemas/                        # user.schema.ts (e-mail único + timestamps)
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── users.repository.ts
│   └── users.module.ts
├── tasks/
│   ├── dto/                            # DTOs de criação, edição e ações específicas
│   ├── enums/                          # TaskStatus, TaskPriority
│   ├── schemas/                        # task.schema.ts (refs para User + timestamps)
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   ├── tasks.repository.ts
│   └── tasks.module.ts
├── app.module.ts
└── main.ts
docs/
└── project-manager-api.postman_collection.json
```
![Arquitetura](docs/Diagrama_geral.png)
---

## Como Executar (Zero Setup via Docker)

### Pré-requisitos
- [Docker](https://www.docker.com/) e Docker Compose instalados.

### Subir a aplicação
Na raiz do projeto, execute:

```bash
docker compose up -d --build
```

O `docker-compose.yml` sobe o MongoDB com `healthcheck` e inicia a API assim que o banco estiver pronto. Na primeira execução, o `SeedService` verifica se o banco está vazio e popula automaticamente **8 usuários** e **10 tarefas**.

Para acompanhar os logs da API e confirmar o seed:

```bash
docker logs -f project-manager-api
```

A API ficará disponível em: `http://localhost:3000`

### Resetar o banco de dados (reexecutar o seed)
Caso queira limpar o volume do MongoDB e voltar ao estado inicial de 8 usuários e 10 tarefas:

```bash
docker compose down -v && docker compose up -d --build
```

### Variáveis de ambiente
O projeto inclui um arquivo `.env.example` como referência:

```env
PORT=3000
MONGO_URI=mongodb://mongo:27017/project-manager
```

---

## Endpoints da API

### Usuários (`/users`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/users` | Cria um novo usuário (e-mail único) |
| `GET` | `/users` | Lista todos os usuários |
| `GET` | `/users/:id` | Busca um usuário por ID |
| `PATCH` | `/users/:id` | Atualiza parcialmente os dados de um usuário |

### Tarefas (`/tasks`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/tasks` | Cria uma nova tarefa (retorna `createdBy` e `participants` populados) |
| `GET` | `/tasks` | Lista todas as tarefas com relacionamentos populados |
| `GET` | `/tasks/:id` | Busca uma tarefa específica por ID |
| `PATCH` | `/tasks/:id` | Atualiza dados gerais da tarefa (`createdBy` é imutável) |
| `DELETE` | `/tasks/:id` | Remove uma tarefa |

### Ações Específicas do Kanban

| Método | Rota | Descrição | Payload |
| :--- | :--- | :--- | :--- |
| `PATCH` | `/tasks/:id/status` | Move a tarefa entre colunas | `{ "status": "To Do" \| "In Progress" \| "Done" }` |
| `PATCH` | `/tasks/:id/progress` | Atualiza o percentual de progresso | `{ "progress": 0..100 }` |
| `PUT` | `/tasks/:id/participants` | Substitui e deduplica a lista de participantes | `{ "participants": ["<userId>", ...] }` |

---

## Regras de Negócio e Validações

- **Validação estrita de payloads:** `ValidationPipe` global configurado com `whitelist: true`, `forbidNonWhitelisted: true` e `transform: true`.
- **Integridade de IDs:** `ParseObjectIdPipe` rejeita IDs malformados com `400 Bad Request` antes de atingir o banco.
- **E-mail único:** validado tanto no `UsersService` quanto via índice `unique` no MongoDB (tratado pelo `MongoExceptionFilter` com `409 Conflict`).
- **Consistência de datas:** `endDate` deve ser igual ou posterior à `startDate`, validado tanto na criação (`POST`) quanto em atualizações parciais (`PATCH`).
- **Valores padrão na criação de tarefas:** `status: "To Do"`, `priority: "Mid"`, `progress: 0` e `participants: []`.
- **Relacionamentos verificados:** `createdBy` (obrigatório e imutável) e todos os IDs em `participants` são validados no banco (`404 Not Found` se inexistentes) e retornados populados com `firstName`, `lastName`, `email` e `avatarURL`.

---

## Testes Automatizados via Postman

A coleção de testes está em `docs/project-manager-api.postman_collection.json` e cobre **27 cenários (34 requisições e 68 asserções)** organizados em três pastas:

- **`Users`:** listagem do seed, criação completa, criação mínima, busca individual e atualização parcial.
- **`Tasks`:** listagem populada, criação completa, criação com valores padrão, edição geral, movimentação de status, limites de progresso (`0`, `50`, `100`), deduplicação de participantes e remoção.
- **`Error Scenarios`:** e-mail duplicado (`409`), payloads inválidos e campos extras (`400`), `ObjectId` malformado (`400`), recursos inexistentes (`404`), status/progresso fora do intervalo (`400`), datas invertidas (`400`) e tentativa de alterar `createdBy` (`400`).

### Como rodar a coleção
1. Garanta que o banco esteja no estado limpo do seed (`docker compose down -v && docker compose up -d --build`).
2. No Postman, importe o arquivo `docs/project-manager-api.postman_collection.json`.
3. Execute a coleção inteira na ordem usando o **Collection Runner** (a variável `baseUrl` já aponta para `http://localhost:3000`).

> **Nota:** A bateria cria 2 usuários e 1 tarefa que permanecem no banco. Para rodar a coleção novamente com todas as asserções de contagem (`C01` e `C06`) passando, resete o volume do Docker antes da nova execução.
```