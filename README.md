# Task Scheduler

![Preview](.github/taskScheduler.png)

Sistema de agendamento de tarefas fullstack com React + Node.js + PostgreSQL.

---

## 📝 Decisões Técnicas

### Arquitetura em Camadas
```
Routes → Middlewares → Controllers → Services → Repositories → Database
```

| Camada | Responsabilidade |
|--------|------------------|
| **Routes** | Endpoints e middlewares |
| **Middlewares** | Auth, validação, ownership |
| **Controllers** | HTTP handlers (thin layer) |
| **Services** | Lógica de negócio |
| **Repositories** | Acesso a dados (Prisma) |

### Patterns Utilizados
- **Repository Pattern**: Abstrai Prisma, facilita testes e troca de ORM
- **Middleware Chain**: Cada middleware com responsabilidade única
- **Optional Auth**: Tasks públicas acessíveis sem login
- **API Versionada**: `/api/v1` preparado para evolução

---

## ✅ Pontos Fortes

- **Arquitetura robusta** - Separação clara de responsabilidades
- **Type safety** - TypeScript + Prisma do banco até a API
- **Testabilidade** - Arquitetura em camadas facilita mocks
- **Documentação** - Swagger integrado
- **Fullstack** - Frontend e backend integrados com Docker

---

## ⚠️ Limitações

- Apenas CRUD de tasks e autenticação implementados
- Sem testes E2E
- Sem cache (Redis)
- Sem WebSockets para real-time

---

## 🔮 O que Melhoraria com Mais Tempo

### Funcionalidades
- Sub-tarefas e dependências
- Categorias/Tags coloridas
- Prazos e ordenação por data
- Prioridades (LOW, MEDIUM, HIGH, URGENT)
- Busca textual (Full-text search) para títulos e descrições
- Dashboard com gráficos

### Infraestrutura
- Cache com Redis para queries frequentes
- WebSockets para updates em tempo real
- Rate limiting
- Monitoramento (Sentry)
- CI/CD pipelines

### Qualidade
- Testes E2E (Playwright)
- Maior cobertura de testes
- Load testing (k6)

---

## 🚀 Quick Start

```bash
git clone <repository-url>
cd task-scheduler
docker compose up --build

# Frontend: http://localhost:5173
# Backend API: http://localhost:3000/api/v1
# Swagger Docs: http://localhost:3000/api-docs
```

---

## 🏗️ Stack

| Camada | Tecnologia |
|--------|------------|
| Frontend | React 19, TypeScript, Vite |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL, Prisma ORM |
| Auth | JWT (bcrypt) |
| Infra | Docker Compose |

---

## 📁 Estrutura

```
├── frontend/          # React App
│   └── src/
│       ├── components/  # UI components
│       ├── pages/       # Routes
│       ├── contexts/    # Auth context
│       └── services/    # API calls
│
├── backend/           # Node.js API
│   └── src/
│       ├── routes/v1/   # Endpoints
│       ├── controllers/ # HTTP handlers
│       ├── services/    # Business logic
│       ├── repositories/# Data access
│       ├── middlewares/ # Auth, validation
│       └── __tests__/   # Unit tests
│
└── docker-compose.yml
```

---

## 🔌 API Endpoints

| Método | Endpoint | Auth | Descrição |
|--------|----------|------|-----------|
| POST | `/auth/register` | ❌ | Criar conta |
| POST | `/auth/login` | ❌ | Obter JWT |
| GET | `/auth/me` | ✅ | Perfil atual |
| GET | `/tasks` | 🔓 | Listar tasks |
| POST | `/tasks` | ✅ | Criar task |
| PUT | `/tasks/:id` | ✅ Owner | Atualizar |
| DELETE | `/tasks/:id` | ✅ Owner | Deletar |

**Query Params:** `?visibility=public|private|all&status=PENDING|IN_PROGRESS|COMPLETED`

---

## ✅ Funcionalidades

### Frontend
- [x] Login/Registro com persistência
- [x] Listagem de tasks públicas (sem login)
- [x] CRUD de tasks (logado)
- [x] Filtros por status e visibilidade
- [x] Editar/Excluir tasks próprias

### Backend
- [x] Autenticação JWT com bcrypt
- [x] CRUD de tasks com ownership
- [x] Visibilidade pública/privada
- [x] Documentação Swagger
- [x] Testes unitários (22 testes)

---

## 🧪 Testes

```bash
cd backend
npm test              # Rodar testes
npm run test:coverage # Com cobertura
```

**Cobertura:** Middlewares (auth, validation) e Utils (validators)

---

## 🔧 Variáveis de Ambiente

```env
# Backend
DATABASE_URL=postgresql://user:pass@localhost:5432/db
JWT_SECRET=your-secret-key
PORT=3000
CORS_ORIGINS=http://localhost:5173

# Frontend
VITE_API_URL=/api/v1
```
