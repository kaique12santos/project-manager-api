# project-manager-api
Desafio 1 - Estagio FellowShip

## Estrutura Inicial do Projeto

```text
project-manager-api/
├── docs/
│   ├── architecture.png
│   └── project-manager.postman_collection.json
├── src/
│   ├── common/
│   │   ├── filters/
│   │   │   └── mongo-exception.filter.ts
│   │   └── pipes/
│   │       └── parse-object-id.pipe.ts
│   ├── database/
│   │   └── seed.ts
│   ├── users/
│   │   ├── dto/
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── schemas/
│   │   │   └── user.schema.ts
│   │   ├── users.controller.ts
│   │   ├── users.module.ts
│   │   ├── users.repository.ts
│   │   └── users.service.ts
│   ├── tasks/
│   │   ├── dto/
│   │   │   ├── create-task.dto.ts
│   │   │   ├── update-task.dto.ts
│   │   │   ├── update-task-status.dto.ts
│   │   │   ├── update-task-progress.dto.ts
│   │   │   └── update-task-participants.dto.ts
│   │   ├── enums/
│   │   │   ├── task-priority.enum.ts
│   │   │   └── task-status.enum.ts
│   │   ├── schemas/
│   │   │   └── task.schema.ts
│   │   ├── tasks.controller.ts
│   │   ├── tasks.module.ts
│   │   ├── tasks.repository.ts
│   │   └── tasks.service.ts
│   ├── app.module.ts
│   └── main.ts
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
└── README.md
```
