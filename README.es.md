<div align="center">

# 💼 Consultoria

### Plataforma Full Stack para la gestión de consultores desarrollada con .NET 10, React, SQL Server, Docker y GitHub Actions

<p>
  <a href="README.md">
    <img src="https://img.shields.io/badge/English-Ver%20versión-6C757D?style=for-the-badge" alt="English" />
  </a>
  <a href="README.es.md">
    <img src="https://img.shields.io/badge/Español-Activo-0A66C2?style=for-the-badge" alt="Español" />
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

## 👋 Acerca del proyecto

**Consultoria** es una aplicación web Full Stack para administrar áreas de especialización, consultores, paquetes de servicio, usuarios y reportes administrativos de una empresa de consultoría.

Fue desarrollada como proyecto profesional de portafolio para aplicar prácticas utilizadas en aplicaciones empresariales:

- Clean Architecture
- Principios SOLID
- Autenticación JWT y autorización por roles
- Concurrencia optimista
- Pruebas automatizadas
- Contenedores Docker
- Integración continua
- Arquitectura frontend orientada a funcionalidades

---

## 📸 Application preview

### 🔐 Inicio de Sesion

<div align="center">
  <img src="https://github.com/user-attachments/assets/6047562e-05d9-4b6e-99a7-963bccbe0418" width="55%" alt="Login screen" />
</div>

---

### 📊 Dashboard

<div align="center">
  <img src="https://github.com/user-attachments/assets/704e9d54-5423-4e62-b013-b32dda9e8ae1" width="48%" alt="Dashboard overview" />
  <img src="https://github.com/user-attachments/assets/7dcf9971-4f52-4788-9ff2-ad2cd99f5ccf" width="48%" alt="Dashboard charts" />
</div>

---

### 👨‍💼 Consultores

<div align="center">
  <img src="https://github.com/user-attachments/assets/8333065a-eadd-44bd-a10d-f17a94b6b0d5" width="75%" alt="Consultants management" />
</div>

---

### 📈 Reportes

<div align="center">
  <img src="https://github.com/user-attachments/assets/a80a8909-c728-4024-8fe0-b2f4f511461f" width="75%" alt="Reports module" />
</div>

---

## ⭐ Aspectos técnicos destacados

<table>
  <tr>
    <td width="50%" valign="top">
      <ul>
        <li>✅ Backend con Clean Architecture</li>
        <li>✅ Frontend con React + TypeScript</li>
        <li>✅ Autenticación JWT</li>
        <li>✅ Roles Admin y User</li>
        <li>✅ FluentValidation</li>
        <li>✅ Manejo global con ProblemDetails</li>
        <li>✅ Concurrencia con SQL Server rowversion</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <ul>
        <li>✅ Pruebas unitarias e integración</li>
        <li>✅ Pruebas frontend con Vitest</li>
        <li>✅ Testcontainers con SQL Server</li>
        <li>✅ Docker Compose</li>
        <li>✅ Frontend servido con Nginx</li>
        <li>✅ Health Checks</li>
        <li>✅ CI con GitHub Actions</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🧰 Stack tecnológico

### Backend

| Tecnología | Uso |
|---|---|
| **C# / .NET 10** | Plataforma backend y lógica de negocio |
| **ASP.NET Core Web API** | API REST y middleware |
| **Entity Framework Core** | ORM, migraciones y persistencia |
| **SQL Server 2022** | Base de datos |
| **JWT Bearer** | Autenticación y autorización |
| **FluentValidation** | Validación de solicitudes |
| **ProblemDetails** | Errores estandarizados |
| **xUnit + Moq** | Pruebas unitarias |
| **Testcontainers** | Base de datos para integración |

### Frontend

| Tecnología | Uso |
|---|---|
| **React 19** | Interfaz de usuario |
| **TypeScript** | Tipado estático |
| **Vite** | Desarrollo y compilación |
| **Material UI** | Componentes responsivos |
| **TanStack Query** | Estado del servidor y caché |
| **React Router** | Navegación |
| **React Hook Form + Zod** | Formularios y validación |
| **Recharts** | Gráficas del dashboard |
| **Orval** | Cliente generado desde OpenAPI |
| **Vitest + RTL** | Pruebas frontend |

### DevOps

| Tecnología | Uso |
|---|---|
| **Docker** | Contenedores |
| **Docker Compose** | Orquestación local |
| **Nginx** | Servidor del frontend |
| **GitHub Actions** | Integración continua |

---

## 🏛️ Arquitectura

### Backend

El backend sigue **Clean Architecture**, manteniendo las reglas de negocio independientes de ASP.NET Core, EF Core y SQL Server.

```mermaid
flowchart LR
    API["🌐 API"] --> APP["🧠 Application"]
    API --> INFRA["🗃️ Infrastructure"]
    INFRA --> APP
    INFRA --> DOMAIN["🏛️ Domain"]
    APP --> DOMAIN
```

| Capa | Responsabilidad |
|---|---|
| 🏛️ **Domain** | Entidades y reglas de negocio |
| 🧠 **Application** | Casos de uso, DTOs, contratos y validaciones |
| 🗃️ **Infrastructure** | EF Core, repositorios, JWT, caché y persistencia |
| 🌐 **API** | Controllers, middleware, seguridad y Health Checks |

### Frontend

El frontend utiliza una arquitectura **orientada a funcionalidades**.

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

## 🗂️ Estructura del proyecto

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

## 🚀 Funcionalidades principales

| Módulo | Funcionalidades |
|---|---|
| 🔐 **Autenticación** | Login, JWT, sesión y cierre automático |
| 👤 **Autorización** | Roles Admin y User de solo lectura |
| 🏷️ **Áreas** | Crear, consultar, actualizar, desactivar y reactivar |
| 👨‍💼 **Consultores** | Área, tarifa, correo y estado |
| 📦 **Paquetes** | Consultor, tarifa y costo calculados automáticamente |
| 📊 **Dashboard** | Métricas y gráficas con información real |
| 📈 **Reportes** | Filtros, paginación y ordenamiento |
| 🔄 **Concurrencia** | Protección contra pérdida de actualizaciones |
| 🔔 **Feedback** | Estados de carga, error y notificaciones |
| ❤️ **Health Checks** | Comprobaciones de disponibilidad |

---

## 🧠 Reglas de negocio

### Consultores

- El correo corporativo debe ser único.
- El área asignada debe existir y estar activa.
- Los registros utilizan desactivación lógica.
- Un consultor solo puede reactivarse si su área está activa.

### Paquetes de servicio

El cliente envía únicamente la información editable:

```json
{
  "nombre": "Administración financiera",
  "consultorId": 2,
  "duracionHoras": 10,
  "descripcion": "Servicio de consultoría financiera."
}
```

El backend determina:

```text
Área → Área del consultor
Tarifa aplicada → Tarifa actual del consultor
Costo → DuraciónHoras × TarifaHoraAplicada
```

La tarifa aplicada se almacena para conservar el costo histórico del paquete aunque la tarifa del consultor cambie posteriormente.

---

## 🔄 Concurrencia optimista

Áreas, consultores y paquetes utilizan SQL Server `rowversion`.

```text
GET del recurso
→ RowVersion V1

Otro usuario modifica el registro
→ Base de datos genera V2

PUT utilizando V1
→ 409 Conflict
```

Esto evita sobrescribir silenciosamente los cambios realizados por otro usuario.

---

## 🔐 Seguridad

La aplicación cuenta con dos roles:

| Rol | Permisos |
|---|---|
| 🛡️ **Admin** | Consultar y administrar áreas, consultores y paquetes |
| 👤 **User** | Consultar información, dashboard y reportes |

La seguridad incluye:

- Tokens JWT firmados
- Validación de issuer y audience
- Claims de identidad y rol
- Hash de contraseñas
- `401 Unauthorized`
- `403 Forbidden`
- Secretos mediante variables de entorno

El backend mantiene siempre la autorización real de los recursos.

---

## 🌐 Endpoints principales

<details>
<summary><strong>Ver endpoints</strong></summary>

### Autenticación

| Método | Endpoint |
|---|---|
| `POST` | `/api/v1/auth/login` |

### Áreas de especialización

| Método | Endpoint |
|---|---|
| `GET / POST` | `/api/v1/areas-especializacion` |
| `GET / PUT / DELETE` | `/api/v1/areas-especializacion/{id}` |
| `PATCH` | `/api/v1/areas-especializacion/{id}/activar` |

### Consultores

| Método | Endpoint |
|---|---|
| `GET / POST` | `/api/v1/consultores` |
| `GET / PUT / DELETE` | `/api/v1/consultores/{id}` |
| `PATCH` | `/api/v1/consultores/{id}/activar` |

### Paquetes

| Método | Endpoint |
|---|---|
| `GET / POST` | `/api/v1/paquetes` |
| `GET / PUT / DELETE` | `/api/v1/paquetes/{id}` |
| `PATCH` | `/api/v1/paquetes/{id}/activar` |

### Reportes

| Método | Endpoint |
|---|---|
| `GET` | `/api/v1/reportes/paquetes-por-area` |
| `GET` | `/api/v1/reportes/consultores-top-facturacion` |

### Health Checks

| Método | Endpoint |
|---|---|
| `GET` | `/health/live` |
| `GET` | `/health/ready` |

</details>

---

## 📬 Manejo de errores

Los errores son procesados globalmente utilizando `ProblemDetails`.

| Código | Uso |
|---|---|
| `400` | Error de validación |
| `401` | Autenticación faltante o inválida |
| `403` | Permisos insuficientes |
| `404` | Recurso no encontrado |
| `409` | Duplicado o conflicto de concurrencia |
| `422` | Regla de negocio |
| `500` | Error inesperado |

---

## 🧪 Pruebas automatizadas

### Backend

```text
tests/
├── Consultoria.UnitTests
└── Consultoria.IntegrationTests
```

Las pruebas de integración utilizan:

```text
WebApplicationFactory
        ↓
Testcontainers
        ↓
SQL Server temporal
```

Entre los escenarios cubiertos se encuentran autenticación, autorización, flujos principales, Health Checks y conflictos de concurrencia.

```bash
dotnet test
```

### Frontend

Las pruebas frontend utilizan:

- Vitest
- React Testing Library
- Jest DOM
- User Event

```bash
cd frontend/consultoria-web
npm test
```

---

## 🔄 Integración continua

GitHub Actions valida automáticamente cada `push` y `pull_request`.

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

Los dos jobs se ejecutan de forma independiente.

---

## 🐳 Entorno Docker

La aplicación completa puede ejecutarse mediante Docker Compose.

```mermaid
flowchart LR
    USER["👤 Navegador"] --> FRONT["⚛️ React + Nginx<br/>Puerto 3000"]
    FRONT --> API["🌐 .NET API<br/>Puerto 8080"]
    API --> DB["🛢️ SQL Server<br/>Puerto 1433"]
    DB --> VOL["💾 Volumen persistente"]
```

| Servicio | Puerto local |
|---|---:|
| Frontend | `3000` |
| API | `8080` |
| SQL Server | `14333` |

---

## ▶️ Inicio rápido

<details>
<summary><strong>Abrir instrucciones</strong></summary>

### Requisitos

- Docker Desktop / Docker Engine
- Docker Compose
- Git

### 1. Clonar repositorio

```bash
git clone <REPOSITORY_URL>
cd Consultoria
```

### 2. Crear variables de entorno

PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux / macOS:

```bash
cp .env.example .env
```

Completar las variables requeridas dentro de `.env`.

### 3. Construir y levantar

```bash
docker compose --env-file .env -f docker/compose.yaml up -d --build
```

### 4. Ver estado

```bash
docker compose --env-file .env -f docker/compose.yaml ps
```

Servicios esperados:

```text
consultoria-frontend
consultoria-api
consultoria-sqlserver
```

### 5. Abrir aplicación

```text
Frontend
http://localhost:3000

API
http://localhost:8080
```

### Comandos útiles

```bash
# Detener
docker compose --env-file .env -f docker/compose.yaml stop

# Volver a iniciar
docker compose --env-file .env -f docker/compose.yaml start

# Eliminar contenedores conservando la base de datos
docker compose --env-file .env -f docker/compose.yaml down
```

</details>

---

## ⚡ Rendimiento

El backend utiliza:

- Paginación SQL mediante `Skip` / `Take`
- `AsNoTracking` para lecturas
- Proyecciones directas a DTOs
- Propagación de `CancellationToken`
- Caché temporal para reportes
- Índices únicos y restricciones relacionales

El frontend utiliza TanStack Query para caché y sincronización del estado del servidor.

---

## 🔭 Mejoras futuras

- 📈 Métricas y trazas con OpenTelemetry
- 🔎 Correlation ID
- 🔐 Refresh Tokens
- 🚀 Deployment automatizado
- 📦 Publicación de imágenes Docker
- 🧪 Mayor cobertura E2E

---

<div align="center">

## 👨‍💻 Autor

### Melanie Pubil

**Software Engineer · Full Stack .NET Developer**

📍 El Salvador

<br>

<em>
Proyecto de portafolio desarrollado para demostrar desarrollo Full Stack,
arquitectura empresarial, seguridad, pruebas automatizadas,
contenedores e Integración Continua.
</em>

</div>
