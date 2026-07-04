Chapter 1
Introduction and User Perspective
Workflow Engine
A Dynamic Workflow Automation Platform Built with Node.js, React, MySQL, Redis, Docker and BullMQ

Modern businesses perform thousands of repetitive operations every day.

A customer signs up.
A payment is completed.
An order is shipped.
A report is generated.
An email is sent.
A webhook is triggered.

Behind every one of these actions lies a workflow.

Most workflow automation platforms provide a collection of predefined workflows that users can configure. While this approach is convenient, it is also restrictive because the platform determines what can and cannot be automated.

This project follows a completely different philosophy.

Instead of providing fixed workflows, it provides a workflow execution engine capable of executing workflows that users create themselves.

The platform acts as an execution runtime rather than a collection of hardcoded automations.

Users design workflows visually, connect multiple execution steps, define execution order, configure parameters, and execute them on demand.

The engine interprets the workflow definition at runtime and executes every step dynamically.

This architecture makes the system flexible, scalable, and easily extensible for future integrations.

Why This Project Exists

Every organization eventually reaches a point where repetitive work begins consuming valuable engineering time.

Consider a few common scenarios.

A company wants to

Send an email whenever a user registers.
Notify Slack when an order is placed.
Generate invoices after successful payments.
Call external APIs after database updates.
Schedule recurring reports.
Chain multiple services together.

Traditionally developers write custom code for every automation.

That approach creates several problems.

Every new automation requires development effort.
Logic becomes tightly coupled with business services.
Changes require redeployment.
Scaling execution becomes difficult.
Monitoring becomes complicated.

This project solves these issues by separating workflow definition from workflow execution.

Instead of writing new code for every business process, users define workflows through the dashboard while the execution engine handles the execution.

The result is a reusable automation platform capable of supporting virtually unlimited workflow combinations.

Core Philosophy

The system follows one simple principle.

The application should never know the workflow beforehand.

Instead,

Users create workflows.

The database stores workflow definitions.

The engine reads those definitions.

Executors interpret every step.

Workers execute jobs.

The workflow finishes without requiring any changes to backend logic.

The backend only understands how to execute different types of steps.

It never needs to understand a specific workflow.

This makes the system data driven rather than code driven.

Key Features
Dynamic Workflow Builder

Users can create completely custom workflows without modifying backend code.

Each workflow consists of multiple ordered execution steps.

Each step stores

Step type
Configuration
Execution order
Input parameters
Output mapping

The engine executes steps sequentially according to their order.

Runtime Execution Engine

Instead of hardcoding business logic, the execution engine reads workflow definitions from the database during execution.

Every workflow is interpreted at runtime.

This allows completely different workflows to use the exact same execution engine.

Queue Based Processing

Workflow executions are not processed directly inside API requests.

Instead,

API

↓

Redis Queue

↓

Worker

↓

Execution Engine

↓

Executors

↓

Database

This architecture prevents long running requests while enabling asynchronous execution.

Reliable Execution

The platform is designed around reliability.

Execution progress is continuously stored.

Failures are logged.

Every execution has its own context.

Individual step status is tracked.

Recovery becomes significantly easier compared to synchronous execution.

Modular Executors

Each workflow step is executed by a dedicated executor.

Examples include

Delay
HTTP Request
Database Query
Email
Future integrations

Adding a new step only requires creating another executor.

The core engine never changes.

This follows the Open Closed Principle.

Transaction Safe Operations

Workflow creation, deletion, updates and step modifications use database transactions.

Either every operation succeeds or the database automatically rolls back to its previous consistent state.

This guarantees data consistency.

Dockerized Deployment

The complete platform runs inside Docker containers.

Services include

Frontend
Backend
MySQL
Redis

A single Docker Compose file starts the complete application.

No manual dependency installation is required.

Technology Stack
Layer	Technology
Frontend	React
Build Tool	Vite
Styling	Tailwind CSS
Backend	Node.js
Framework	Express.js
Database	MySQL
Cache	Redis
Queue	BullMQ
ORM	Sequelize
Authentication	JWT
Containerization	Docker
Orchestration	Docker Compose
High Level Architecture
                    ┌─────────────────────────┐
                    │        React UI         │
                    └────────────┬────────────┘
                                 │
                           HTTP REST APIs
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │      Express Server     │
                    └────────────┬────────────┘
                                 │
             ┌───────────────────┼───────────────────┐
             │                   │                   │
             ▼                   ▼                   ▼
      Authentication      Workflow APIs       Execution APIs
             │                   │                   │
             └───────────────────┼───────────────────┘
                                 │
                           Service Layer
                                 │
                           Repository Layer
                                 │
                     ┌───────────┴───────────┐
                     ▼                       ▼
                 MySQL                  Redis Queue
                                             │
                                             ▼
                                      BullMQ Worker
                                             │
                                             ▼
                                     Workflow Engine
                                             │
                                             ▼
                                   Dynamic Executors
                                             │
                                             ▼
                                        Step Results
Folder Structure
workflow-engine/

├── backend/
│
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── repositories/
│   ├── engine/
│   ├── executors/
│   ├── workers/
│   ├── queues/
│   ├── middleware/
│   ├── config/
│   ├── models/
│   └── utils/
│
├── frontend/
│
│   ├── src/
│   │
│   ├── pages/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── assets/
│
├── docker-compose.yml
├── Dockerfile
└── README.md

Each directory has a single responsibility.

Backend handles execution.

Frontend handles visualization.

Database stores definitions.

Redis manages execution queues.

Workers process jobs.

Executors perform actual work.

Client Journey

The following illustrates how a user interacts with the platform from beginning to end.

Open Dashboard

        │

        ▼

Create Workflow

        │

        ▼

Give Workflow Name

        │

        ▼

Add Execution Steps

        │

        ▼

Configure Every Step

        │

        ▼

Save Workflow

        │

        ▼

Execute Workflow

        │

        ▼

Monitor Execution

        │

        ▼

View Step Results

        │

        ▼

Execution Completed

The user never interacts with queues, workers, Redis, or executors directly.

Those components remain completely hidden behind the user interface.

User Journey in Detail
Step 1

The user opens the dashboard.

The dashboard displays all previously created workflows together with execution statistics.

The user can

Create workflows
Edit workflows
Delete workflows
Execute workflows
View execution history
Step 2

The user creates a new workflow.

A workflow represents an automation process.

Initially it contains no execution steps.

Step 3

The user starts adding steps.

Each step represents one executable action.

For every step the user configures

Name
Type
Order
Configuration
Parameters

The platform stores this information in the database.

No backend code changes occur.

Step 4

The workflow is saved.

The backend validates

Workflow structure
Step ordering
Required fields
Configuration integrity

After validation, the workflow becomes available for execution.

Step 5

The user clicks Execute.

At this moment the workflow is not executed immediately.

Instead,

The API validates the request.

Creates a workflow run.

Stores execution metadata.

Pushes a job into Redis.

Returns immediately to the client.

This keeps the application responsive regardless of workflow complexity.

Step 6

A worker receives the queued job.

The worker starts the execution engine.

The engine

Loads workflow definition
Loads workflow steps
Creates execution context
Starts sequential execution
Step 7

Every step is executed.

The engine identifies the executor responsible for that step type.

Example

Delay Step

↓

Delay Executor

↓

Wait

↓

Return Success
HTTP Step

↓

HTTP Executor

↓

Call External API

↓

Store Response

Every executor follows the same interface, allowing the engine to remain completely generic.

Step 8

After every successful execution,

Progress is stored.

Status is updated.

Execution metadata is recorded.

Logs are generated.

The engine then proceeds to the next step.

Step 9

After the final step,

The workflow status changes to Completed.

The execution summary becomes available on the dashboard.

Users can inspect

Execution duration
Step status
Logs
Outputs
Errors if any occurred
End to End Workflow
User

 │

 ▼

React Dashboard

 │

 ▼

REST API

 │

 ▼

Create Execution Record

 │

 ▼

Push Job To Redis

 │

 ▼

BullMQ Queue

 │

 ▼

Worker Picks Job

 │

 ▼

Workflow Engine

 │

 ▼

Load Workflow

 │

 ▼

Execute Step 1

 │

 ▼

Execute Step 2

 │

 ▼

Execute Step 3

 │

 ▼

Store Results

 │

 ▼

Complete Execution

 │

 ▼

Dashboard Updates
Screenshots

Replace the placeholders below with screenshots once the UI is finalized.

Dashboard
<img width="1150" height="372" alt="image" src="https://github.com/user-attachments/assets/9e17ed96-51f3-41fa-a863-7ce7f50b3309" />

Workflow Builder
[ Workflow Builder Screenshot ]
Create Workflow Dialog
[ Create Workflow Screenshot ]
Workflow Details
[ Workflow Details Screenshot ]
Execution History
[ Execution History Screenshot ]
Run Details
[ Run Details Screenshot ]
What Makes This Project Different

Most automation platforms expose a fixed collection of workflows.

This project exposes an execution engine.

That distinction fundamentally changes the architecture.

Instead of building automations one by one, the project builds a reusable system capable of executing any workflow that conforms to its execution model.

The engine is generic.

Executors are modular.

The database defines behavior.

Redis enables asynchronous execution.

Workers provide scalability.

Docker ensures reproducible deployments.

Together, these components form a production-oriented workflow automation platform that is extensible, maintainable, and designed with modern backend architecture principles.

What's Next

Now that we've explored the project from the user's perspective, the next chapter dives into the infrastructure that powers it.

We will examine how Docker, Docker Compose, networking, volumes, Redis, MySQL, and container orchestration work together to create a fully reproducible development environment and why each infrastructure decision was made.
