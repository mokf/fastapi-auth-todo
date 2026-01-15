# Distributed Auth & Todo System

## 1. General Description
This project represents a microservices-based architecture for a Task Management System. It demonstrates the interaction between an Identity Provider (Auth Service) and a Resource Provider (Todo Service) using a secure token-based authentication mechanism.

The system is built to showcase:
- **Microservices communication** (synchronous HTTP).
- **Containerization** with Docker & Docker Compose.
- **Database management** with PostgreSQL (handling multiple schemas/tables).
- **RESTful API design** with FastAPI.

## 2. Project Structure
```text
.
├── auth_service/       # Identity Provider (FastAPI)
├── todo_service/       # Task Manager (FastAPI)
├── docker-compose.yml  # Orchestration
└── README.md           # Documentation