Chapter 1
Workflow Engine
A Dynamic Workflow Automation Platform Built with React, Node.js, MySQL, Redis, BullMQ and Docker














Project Banner

Replace this section with a hero image or animated GIF.

<p align="center">
    <img src="docs/images/banner.png" width="100%">
</p>
Overview

Workflow Engine is a dynamic workflow automation platform that allows users to create, configure, and execute custom workflows without modifying backend code.

Unlike traditional automation platforms that expose a limited set of predefined workflows, this project provides a generic execution engine capable of interpreting workflow definitions stored in the database and executing them dynamically at runtime.

The platform separates workflow definition from workflow execution, making it highly extensible, reusable, and scalable.

Instead of hardcoding business logic, workflows become data.

The execution engine simply interprets that data.

This architecture enables developers to build new automation pipelines through the user interface rather than writing additional backend code.

Why This Project?

Modern applications perform thousands of repetitive operations.

Examples include

Sending welcome emails
Triggering webhooks
Calling third party APIs
Waiting for scheduled delays
Generating reports
Processing background jobs
Synchronizing data between systems

Most companies solve these problems by writing dedicated code for every automation.

Although functional, this approach introduces several drawbacks.

Problem	Traditional Systems
New automation requires coding	✅
Redeployment required	✅
Logic tightly coupled	✅
Difficult to scale	✅
Hard to monitor	✅

This project solves these limitations by introducing a generic execution engine.

Instead of writing new code, users define workflows through the dashboard while the backend executes them dynamically.

Core Philosophy

The guiding principle behind this project is simple.

The backend should never know the workflow beforehand.

Instead, the backend only understands how to execute individual step types.

Everything else is driven by the database.

User creates workflow

↓

Workflow stored in MySQL

↓

Execution Engine loads workflow

↓

Engine selects executor

↓

Executor performs action

↓

Result stored

↓

Next step begins

Because workflows are interpreted rather than hardcoded, the platform remains flexible regardless of how many workflow combinations users create.

Key Features
Dynamic Workflow Builder

Create custom workflows directly from the dashboard without changing backend code.

Runtime Execution Engine

Workflow definitions are interpreted dynamically during execution instead of being hardcoded.

Background Processing

Workflow execution occurs asynchronously through BullMQ workers, ensuring that API requests remain fast and responsive.

Modular Executors

Each step type has its own executor.

Adding support for a new action requires creating only a new executor without modifying the execution engine.

Transaction Safe Operations

Workflow creation, deletion, and updates are protected by SQL transactions, guaranteeing database consistency.

Dockerized Environment

The entire platform runs through Docker Compose with isolated containers for

Frontend
Backend
MySQL
Redis

allowing a one-command project startup.

Technology Stack
Layer	Technology
Frontend	React + Vite
Styling	Tailwind CSS
Backend	Node.js + Express
Database	MySQL
Queue	BullMQ
Cache	Redis
ORM	Sequelize
Authentication	JWT
Containerization	Docker
Orchestration	Docker Compose
High Level Architecture
```mermaid
flowchart TD

A[React Dashboard]

B[Express Server]

C[Authentication APIs]

D[Workflow APIs]

E[Execution APIs]

F[Service Layer]

G[Repository Layer]

H[(MySQL)]

I[(Redis Queue)]

J[BullMQ Worker]

K[Workflow Engine]

L[Dynamic Executors]

M[Workflow Results]

A --> B

B --> C
B --> D
B --> E

C --> F
D --> F
E --> F

F --> G

G --> H

F --> I

I --> J

J --> K

K --> L

L --> M

M --> H
```

GitHub renders this as a proper architecture diagram.

Folder Structure
workflow-engine/

├── backend
│   ├── config
│   ├── controllers
│   ├── engine
│   ├── executors
│   ├── middleware
│   ├── models
│   ├── queues
│   ├── repositories
│   ├── routes
│   ├── services
│   ├── utils
│   └── workers
│
├── frontend
│   ├── public
│   └── src
│       ├── assets
│       ├── components
│       ├── hooks
│       ├── pages
│       ├── services
│       └── utils
│
├── docker-compose.yml
├── Dockerfile
└── README.md
Screenshots
Dashboard

Insert dashboard screenshot here.

Workflow Builder

Insert workflow builder screenshot here.

Workflow Details

Insert workflow details screenshot here.

Execution History

Insert execution history screenshot here.

User Journey
```mermaid
journey
title User Journey

section Dashboard
Open Dashboard: 5: User

Create Workflow: 5: User

Configure Steps: 5: User

Save Workflow: 5: User

Execute Workflow: 5: User

Monitor Progress: 5: User

View Results: 5: User
```
End to End Workflow
```mermaid
sequenceDiagram

participant U as User

participant R as React

participant A as Express API

participant Q as BullMQ

participant W as Worker

participant E as Engine

participant DB as MySQL

U->>R: Click Execute

R->>A: POST /execute

A->>DB: Create Workflow Run

A->>Q: Push Job

A-->>R: 202 Accepted

Q->>W: Deliver Job

W->>E: Start Execution

E->>DB: Load Workflow

loop Each Step

E->>E: Select Executor

E->>DB: Store Result

end

E->>DB: Mark Completed
```
What Makes This Project Different?

Most workflow platforms provide predefined automations that users configure.

This project instead provides a reusable execution engine capable of interpreting and executing arbitrary workflows defined by users.

The backend is unaware of individual workflows. It simply executes step types based on the workflow definition stored in the database.

This data-driven architecture offers several advantages:

Flexibility: New workflows require no backend changes.
Extensibility: New step types can be added with new executors.
Scalability: BullMQ workers can be scaled horizontally.
Maintainability: Clear separation of concerns through service, repository, and execution layers.
Reliability: Transactional database operations and asynchronous processing improve robustness.
Next Chapter

The next chapter explores the infrastructure that powers the Workflow Engine. It explains why Docker and Docker Compose were chosen, how containers communicate over Docker networks, why Redis and MySQL run in separate containers, the role of volumes and initialization scripts, startup ordering, port mapping, and how the complete application can be launched with a single command.
