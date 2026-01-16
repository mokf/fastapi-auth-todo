# Distributed Auth & Todo System

## 1. General Description
This project represents a microservices-based architecture for a Task Management System. It demonstrates the interaction between an Identity Provider (Auth Service) and a Resource Provider (Todo Service) using a secure token-based authentication mechanism.

The system is built to showcase:
- **Microservices communication** (synchronous HTTP).
- **Containerization** with Docker & Docker Compose.
- **Database management** with PostgreSQL (handling multiple schemas/tables).
- **REST API design** with FastAPI.

## 2. Project Structure
```text
.
├── auth_service/          # Identity Provider
│   ├── main.py            # API Routes (Register, Login, Me)
│   ├── models.py          # User DB Model
│   ├── schemas.py         # Pydantic DTOs
│   ├── security.py        # JWT & Hash logic
│   ├── database.py        # DB Connection
│   ├── Dockerfile
│   └── requirements.txt
├── todo_service/          # Task Manager
│   ├── main.py            # API Routes (CRUD Tasks + Auth check)
│   ├── models.py          # Task DB Model
│   ├── schemas.py         # Pydantic DTOs
│   ├── database.py        # DB Connection
│   ├── Dockerfile
│   └── requirements.txt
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
