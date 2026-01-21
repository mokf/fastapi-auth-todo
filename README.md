# Distributed Auth & Todo System (Polyglot)

## 1. Project Overview
This project demonstrates a **Polyglot Microservices Architecture**.
- **Auth Service (Python):** Handles identity using FastAPI & SQLAlchemy.
- **Todo Service (Node.js):** Handles tasks using Express & Sequelize.

**Stack:**
- Python 3.9 (FastAPI)
- Node.js 18 (Express)
- PostgreSQL
- Docker Compose
## 2. Project Structure
```text
.
├── .github/               # CI/CD Workflows
├── auth_service/          # Identity Provider (Python/FastAPI)
│   ├── main.py            # API Routes (Register, Login, Me)
│   ├── models.py          # User DB Model
│   ├── schemas.py         # Pydantic DTOs
│   ├── security.py        # JWT & Hash logic
│   ├── database.py        # DB Connection
│   ├── Dockerfile
│   └── requirements.txt
├── tests/                 # Integration Tests (Python/Pytest)
├── todo_service/          # Task Manager (Node.js/Express)
│   ├── index.js           # Main App (Express + Routes + Model)
│   ├── database.js        # DB Connection (Sequelize)
│   ├── package.json       # Node Dependencies
│   └── Dockerfile
├── docker-compose.yml     # Infrastructure Orchestration
└── README.md              # Documentation
```
## 3. Database Schema
The project uses PostgreSQL.

| Column           |     Type     |                   Description |
|------------------|:------------:|------------------------------:|
| id               | Integer (PK) |                Unique user ID |
| email            |    String    | Unique email (used for login) |
| hashed_password  |    String    |                   Bcrypt hash |


| Column      | Type         | Description                                 |
|-------------|:-------------|---------------------------------------------|
| id          | Integer (PK) | Unique task ID                              |
| title       | String       | Task title                                  |
| description | String       | Task details                                |
| status      | String       | default: 'todo'                             |
| user_id     | Integer      | Logical link to User ID (from Auth Service) |

## 4. Architecture Diagram
```mermaid
graph LR
    Client([Client / Browser])
    
    subgraph Docker Network
        Auth[Auth Service :8001]
        Todo[Todo Service :8002]
        DB[(PostgreSQL)]
        
        Client -- 1. Login --> Auth
        Auth -- 2. Returns JWT --> Client
        
        Client -- 3. Create task with JWT --> Todo
        Todo -- 4. Validate token HTTP --> Auth
        
        Auth --> DB
        Todo --> DB
    end
```

## 5. How to Run
### Prerequisites
* Docker & Docker Compose installed.
### Steps
1. Build and Run:
```bash
  docker-compose up --build
```
2. Access API documentation (Swagger UI):
* Auth Service: http://localhost:8001/docs
* Todo Service: http://localhost:8002/docs

## 6. Testing Flow
1. Go to Auth Service -> POST /register (Create user).

2. Go to Auth Service -> POST /login -> Copy the access_token.

3. Go to Todo Service -> Click Authorize -> Paste the token.

4. Go to Todo Service -> POST /tasks (Create a task).
