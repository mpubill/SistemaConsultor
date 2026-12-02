<div align="center">

# 💼 Consultoria

### Full Stack consulting management platform built with .NET 10, React, SQL Server, Docker, and GitHub Actions

<p>
  <a href="README.md">
    <img src="https://img.shields.io/badge/English-Active-0A66C2?style=for-the-badge" alt="English" />
  </a>
  <a href="README.es.md">
    <img src="https://img.shields.io/badge/Español-Ver%20versión-6C757D?style=for-the-badge" alt="Español" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/.NET-10.0-512BD4?logo=dotnet&logoColor=white" alt=".NET 10" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Frontend-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/SQL%20Server-2022-CC2927?logo=microsoftsqlserver&logoColor=white" alt="SQL Server" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white" alt="Docker Compose" />
  <img src="https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions" />
</p>

</div>

---

## 👋 About the project

**Consultoria** is a Full Stack web application for managing a consulting company's specialization areas, consultants, service packages, users, and administrative reports.

The project was created as a professional portfolio application focused on enterprise development practices such as:

- Clean Architecture
- SOLID principles
- JWT authentication and role authorization
- Optimistic concurrency
- Automated testing
- Dockerized environments
- Continuous Integration
- Feature-based React architecture

---

## 📸 Application preview

### 🔐 Login

<div align="center">
  <img src="https://github.com/user-attachments/assets/6047562e-05d9-4b6e-99a7-963bccbe0418" width="58%" alt="Login screen" />
</div>

---

### 📊 Dashboard

<div align="center">
  <img src="https://github.com/user-attachments/assets/704e9d54-5423-4e62-b013-b32dda9e8ae1" width="48%" alt="Dashboard overview" />
  <img src="https://github.com/user-attachments/assets/7dcf9971-4f52-4788-9ff2-ad2cd99f5ccf" width="48%" alt="Dashboard charts" />
</div>

---

### 👨‍💼 Consultants

<div align="center">
  <img src="https://github.com/user-attachments/assets/8333065a-eadd-44bd-a10d-f17a94b6b0d5" width="75%" alt="Consultants management" />
</div>

---

### 📈 Reports

<div align="center">
  <img src="https://github.com/user-attachments/assets/a80a8909-c728-4024-8fe0-b2f4f511461f" width="48%" alt="Reports module" />
  <img alt="image" src="https://github.com/user-attachments/assets/4eb6a21d-60a8-4733-93b2-686522bf5205" width="48%" />
</div>

---

## ⭐ Engineering highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <ul>
        <li>✅ Clean Architecture backend</li>
        <li>✅ React + TypeScript frontend</li>
        <li>✅ JWT authentication</li>
        <li>✅ Admin and User roles</li>
        <li>✅ FluentValidation</li>
        <li>✅ Global ProblemDetails handling</li>
        <li>✅ SQL Server rowversion concurrency</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <ul>
        <li>✅ Unit and integration tests</li>
        <li>✅ Frontend tests with Vitest</li>
        <li>✅ Testcontainers with SQL Server</li>
        <li>✅ Docker Compose environment</li>
        <li>✅ Nginx frontend container</li>
        <li>✅ Health checks</li>
        <li>✅ GitHub Actions CI</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🧰 Technology stack

### Backend

| Technology | Usage |
|---|---|
| **C# / .NET 10** | Backend platform and business logic |
| **ASP.NET Core Web API** | REST endpoints and middleware |
| **Entity Framework Core** | ORM, migrations and persistence |
| **SQL Server 2022** | Relational database |
| **JWT Bearer** | Authentication and authorization |
| **FluentValidation** | Request validation |
| **ProblemDetails** | Standardized API errors |
| **xUnit + Moq** | Unit testing |
| **Testcontainers** | Integration test database |

### Frontend

| Technology | Usage |
|---|---|
| **React 19** | User interface |
| **TypeScript** | Static typing |
| **Vite** | Development and production build |
| **Material UI** | Responsive UI components |
| **TanStack Query** | API state, caching and mutations |
| **React Router** | Navigation |
| **React Hook Form + Zod** | Forms and validation |
| **Recharts** | Dashboard charts |
| **Orval** | OpenAPI client generation |
| **Vitest + RTL** | Frontend testing |

### DevOps

| Technology | Usage |
|---|---|
| **Docker** | Application containers |
| **Docker Compose** | Local orchestration |
| **Nginx** | Production frontend server |
| **GitHub Actions** | Continuous Integration |

---

## 🏛️ Architecture

### Backend

The backend follows **Clean Architecture**, keeping business rules independent from ASP.NET Core, EF Core and SQL Server.

```mermaid
flowchart LR
    API["🌐 API"] --> APP["🧠 Application"]
    API --> INFRA["🗃️ Infrastructure"]
    INFRA --> APP
    INFRA --> DOMAIN["🏛️ Domain"]
    APP --> DOMAIN
```

| Layer | Responsibility |
|---|---|
| 🏛️ **Domain** | Entities and business rules |
| 🧠 **Application** | Use cases, DTOs, contracts and validation |
| 🗃️ **Infrastructure** | EF Core, repositories, JWT, cache and persistence |
| 🌐 **API** | Controllers, middleware, security and health checks |

### Frontend

The frontend uses a **feature-based architecture**.

```text
frontend/consultoria-web/src/

├── app/
│   ├── layouts/
│   ├── navigation/
│   ├── providers/
│   ├── router/
│   └── theme/
│
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── areas/
│   ├── consultants/
│   ├── packages/
│   └── reports/
│
└── shared/
    ├── api/
    ├── auth/
    └── feedback/
```

---

## 🗂️ Project structure

```text
Consultoria/
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── docker/
│   ├── Dockerfile
│   └── compose.yaml
│
├── frontend/
│   └── consultoria-web/
│       ├── docker/
│       │   ├── Dockerfile
│       │   └── nginx.conf
│       └── src/
│
├── src/
│   ├── Consultoria.Api/
│   ├── Consultoria.Application/
│   ├── Consultoria.Domain/
│   └── Consultoria.Infrastructure/
│
├── tests/
│   ├── Consultoria.UnitTests/
│   └── Consultoria.IntegrationTests/
│
├── .env.example
├── Consultoria.slnx
├── README.md
└── README.es.md
```

---

## 🚀 Main features

| Module | Capabilities |
|---|---|
| 🔐 **Authentication** | Login, JWT session and automatic logout |
| 👤 **Authorization** | Admin and read-only User roles |
| 🏷️ **Areas** | Create, read, update, deactivate and reactivate |
| 👨‍💼 **Consultants** | Management of area, rate, email and status |
| 📦 **Packages** | Consultant assignment and automatic cost calculation |
| 📊 **Dashboard** | Metrics and charts based on real API data |
| 📈 **Reports** | Filtering, pagination and sorting |
| 🔄 **Concurrency** | Lost-update protection with `RowVersion` |
| 🔔 **Feedback** | Loading, error states and success/error notifications |
| ❤️ **Health** | Liveness and readiness checks |

---

## 🧠 Business rules

### Consultants

- Corporate email must be unique.
- The specialization area must exist and be active.
- Records use logical deactivation instead of physical deletion.
- A consultant can only be reactivated if the related area is active.

### Service packages

The client provides the editable information:

```json
{
  "nombre": "Financial administration",
  "consultorId": 2,
  "duracionHoras": 10,
  "descripcion": "Financial consulting service."
}
```

The backend determines:

```text
Area → Consultant's area
Applied rate → Consultant's current hourly rate
Cost → DurationHours × AppliedHourlyRate
```

The applied hourly rate is stored to preserve historical package costs even if the consultant's current rate changes later.

---

## 🔄 Optimistic concurrency

Areas, consultants and packages use SQL Server `rowversion`.

```text
GET resource
→ receive RowVersion V1

Another user updates the resource
→ database generates V2

PUT using V1
→ 409 Conflict
```

This prevents silent overwriting of another user's changes.

---

## 🔐 Security

Two application roles are available:

| Role | Permissions |
|---|---|
| 🛡️ **Admin** | Read and manage areas, consultants and packages |
| 👤 **User** | Read information, dashboard and reports |

Security includes:

- Signed JWT tokens
- Issuer and audience validation
- Role claims
- Password hashing
- `401 Unauthorized`
- `403 Forbidden`
- Environment-based secrets

The backend remains the authoritative security layer.

---

## 🌐 API endpoints

<details>
<summary><strong>View main endpoints</strong></summary>

### Authentication

| Method | Endpoint |
|---|---|
| `POST` | `/api/v1/auth/login` |

### Specialization areas

| Method | Endpoint |
|---|---|
| `GET / POST` | `/api/v1/areas-especializacion` |
| `GET / PUT / DELETE` | `/api/v1/areas-especializacion/{id}` |
| `PATCH` | `/api/v1/areas-especializacion/{id}/activar` |

### Consultants

| Method | Endpoint |
|---|---|
| `GET / POST` | `/api/v1/consultores` |
| `GET / PUT / DELETE` | `/api/v1/consultores/{id}` |
| `PATCH` | `/api/v1/consultores/{id}/activar` |

### Packages

| Method | Endpoint |
|---|---|
| `GET / POST` | `/api/v1/paquetes` |
| `GET / PUT / DELETE` | `/api/v1/paquetes/{id}` |
| `PATCH` | `/api/v1/paquetes/{id}/activar` |

### Reports

| Method | Endpoint |
|---|---|
| `GET` | `/api/v1/reportes/paquetes-por-area` |
| `GET` | `/api/v1/reportes/consultores-top-facturacion` |

### Health

| Method | Endpoint |
|---|---|
| `GET` | `/health/live` |
| `GET` | `/health/ready` |

</details>

---

## 📬 API errors

Errors are handled globally using `ProblemDetails`.

| Code | Usage |
|---|---|
| `400` | Validation error |
| `401` | Missing or invalid authentication |
| `403` | Insufficient permissions |
| `404` | Resource not found |
| `409` | Duplicate or concurrency conflict |
| `422` | Business rule violation |
| `500` | Unexpected error |

---

## 🧪 Automated testing

### Backend

```text
tests/
├── Consultoria.UnitTests
└── Consultoria.IntegrationTests
```

Integration tests use:

```text
WebApplicationFactory
        ↓
Testcontainers
        ↓
Temporary SQL Server
```

Covered scenarios include authentication, authorization, business flows, health checks and concurrency conflicts.

```bash
dotnet test
```

### Frontend

Frontend testing uses:

- Vitest
- React Testing Library
- Jest DOM
- User Event

```bash
cd frontend/consultoria-web
npm test
```

---

## 🔄 Continuous Integration

GitHub Actions validates every `push` and `pull_request`.

```text
GitHub Actions
│
├── Backend
│   ├── Restore
│   ├── Build
│   ├── Unit Tests
│   └── Integration Tests
│
└── Frontend
    ├── npm ci
    ├── Type Check
    ├── ESLint
    ├── Vitest
    └── Production Build
```

Both jobs run independently.

---

## 🐳 Docker environment

The complete application runs with Docker Compose.

```mermaid
flowchart LR
    USER["👤 Browser"] --> FRONT["⚛️ React + Nginx<br/>Port 3000"]
    FRONT --> API["🌐 .NET API<br/>Port 8080"]
    API --> DB["🛢️ SQL Server<br/>Port 1433"]
    DB --> VOL["💾 Persistent Volume"]
```

| Service | Host port |
|---|---:|
| Frontend | `3000` |
| API | `8080` |
| SQL Server | `14333` |

---

## ▶️ Quick start

<details>
<summary><strong>Open setup instructions</strong></summary>

### Requirements

- Docker Desktop / Docker Engine
- Docker Compose
- Git

### 1. Clone

```bash
git clone <REPOSITORY_URL>
cd Consultoria
```

### 2. Configure environment

PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux / macOS:

```bash
cp .env.example .env
```

Complete the required values inside `.env`.

### 3. Build and start

```bash
docker compose --env-file .env -f docker/compose.yaml up -d --build
```

### 4. Check containers

```bash
docker compose --env-file .env -f docker/compose.yaml ps
```

Expected services:

```text
consultoria-frontend
consultoria-api
consultoria-sqlserver
```

### 5. Open the application

```text
Frontend
http://localhost:3000

API
http://localhost:8080
```

### Useful commands

```bash
# Stop containers
docker compose --env-file .env -f docker/compose.yaml stop

# Start again
docker compose --env-file .env -f docker/compose.yaml start

# Remove containers while preserving database volume
docker compose --env-file .env -f docker/compose.yaml down
```

</details>

---

## ⚡ Performance considerations

The backend applies:

- SQL pagination with `Skip` / `Take`
- `AsNoTracking` for read-only queries
- Direct projection to DTOs
- `CancellationToken` propagation
- Temporary report caching
- Unique indexes and relational constraints

The frontend uses TanStack Query for cache management and server-state synchronization.

---

## 🔭 Planned improvements

- 📈 OpenTelemetry metrics and distributed tracing
- 🔎 Correlation IDs
- 🔐 Refresh tokens
- 🚀 Automated deployment
- 📦 Container image publication
- 🧪 Additional E2E coverage

---

<div align="center">

## 👨‍💻 Author

### Melanie Pubil

**Software Engineer · Full Stack .NET Developer**

📍 El Salvador

<br>

<em>
Portfolio project created to demonstrate Full Stack development, enterprise architecture,
security, automated testing, containerization and Continuous Integration.
</em>

</div>
