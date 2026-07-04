<img width="1465" height="583" alt="image" src="https://github.com/user-attachments/assets/37e67619-ec30-42cc-949f-2d6888ae5969" />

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
<img width="607" height="756" alt="image" src="https://github.com/user-attachments/assets/bf35467d-d108-4265-9898-302fed8b5800" />

<img width="289" height="613" alt="image" src="https://github.com/user-attachments/assets/397b06ab-cdd5-4c7c-a86d-be74b7665dda" />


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
<img width="1128" height="367" alt="image" src="https://github.com/user-attachments/assets/17fe2576-dd77-4a07-aab2-ba6753acee5b" />

Workflow Builder
<img width="1124" height="385" alt="image" src="https://github.com/user-attachments/assets/dd749086-f041-4fca-a38c-660218fab3ea" />
<img width="1121" height="393" alt="image" src="https://github.com/user-attachments/assets/6d1dc563-1f19-4b6e-9d3e-a079bf9ad15f" />

Run Details
<img width="1105" height="685" alt="image" src="https://github.com/user-attachments/assets/27386b18-d769-4e85-a4e5-b4d213d91c5a" />
<img width="1116" height="881" alt="image" src="https://github.com/user-attachments/assets/87e0786e-c51b-4276-8da5-80f0a2501678" />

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

Chapter 2
Docker & Infrastructure
2.1 Why Docker?

📌 Figure 2.1 Project Deployment Without Docker vs With Docker

Before Docker, running a software project required every developer to manually install and configure all dependencies on their local machine.

For this project, a developer would need to install

Node.js
npm
MySQL
Redis
BullMQ dependencies
Environment variables
Database schema
Required ports
Project dependencies

Although this process seems manageable for a single developer, it quickly becomes problematic as the project grows.

Different operating systems, Node.js versions, Redis versions, MySQL configurations, or environment settings can all introduce inconsistencies. A project that works perfectly on one machine may fail on another simply because of differences in the development environment.

Docker eliminates these inconsistencies by packaging an application together with everything it needs to run.

Each service executes inside an isolated container that contains its own runtime, libraries, dependencies, and configuration.

Instead of configuring every dependency manually, developers only need Docker installed on their machine.

Running a single command starts the complete application with an identical environment every time.

This ensures consistency across development, testing, and production.

2.2 Why Docker Compose?

📌 Figure 2.2 Docker Compose Architecture

Docker is responsible for running individual containers.

However, this project is not a single application.

It consists of multiple independent services working together.

The platform contains

React Frontend
Express Backend
MySQL Database
Redis
BullMQ Worker

Running these containers manually would require multiple commands.

docker run ...
docker run ...
docker run ...
docker run ...
docker run ...

Additionally, every container would need

Network configuration
Environment variables
Port mappings
Restart policies
Dependency ordering
Volume mappings

Managing this manually becomes difficult and error-prone.

Docker Compose solves this problem by allowing the complete infrastructure to be defined declaratively inside a single docker-compose.yml file.

Starting the platform requires only

docker compose up

Docker Compose automatically

Creates the network
Builds images
Starts containers
Mounts volumes
Connects services
Resolves container names
Applies restart policies

As a result, the entire application behaves as a single deployable unit.

2.3 Multi Container Architecture

📌 Figure 2.3 Multi Container Architecture

The application is composed of four primary containers.

<img width="211" height="212" alt="image" src="https://github.com/user-attachments/assets/8ae4ff57-fe8d-4ec2-8c68-23179b5ec5e2" />


Each container is responsible for a single concern.

Frontend Container

Hosts the React application and provides the graphical interface through which users create and manage workflows.

Responsibilities

Dashboard
Workflow Builder
Execution History
API Communication
Backend Container

Hosts the Express application.

Responsibilities

Authentication
Workflow APIs
Execution APIs
Business Logic
Database Operations
MySQL Container

Stores all persistent application data.

Responsibilities

Users
Workflows
Steps
Workflow Runs
Step Executions
Redis Container

Acts as an in-memory message broker.

Responsibilities

Queue storage
Background jobs
Worker communication

Redis ensures API requests remain fast by moving long-running tasks to background workers.

Worker

Consumes BullMQ jobs from Redis and executes workflow steps asynchronously.

Responsibilities

Execute queued workflows
Update execution status
Store results
Handle failures
2.4 Container Communication

📌 Figure 2.4 Docker Network Communication

Docker Compose automatically creates a private bridge network.

Every container joins this network.

Instead of using IP addresses, containers communicate using service names.

For example

Frontend

↓

http://backend:5000

↓

Backend

↓

mysql

↓

redis

Inside Docker,

The backend never connects to

localhost

Instead it connects to

mysql

because Docker's internal DNS automatically resolves container names.

This greatly simplifies networking.

2.5 Why 0.0.0.0?

📌 Figure 2.5 Container Networking

When an application starts, it must decide which network interface it should listen on.

If Express starts using

localhost

the server becomes accessible only inside its own container.

No other container can reach it.

Instead, Express starts with

app.listen(PORT, "0.0.0.0")

The address 0.0.0.0 instructs the application to listen on all available network interfaces inside the container.

This allows

Docker port mapping
Frontend communication
Worker communication
Health checks

Without binding to 0.0.0.0, external requests would fail even if ports were correctly mapped.

2.6 Volumes

📌 Figure 2.6 Docker Volume Mapping

Containers are ephemeral.

If a MySQL container is deleted, everything stored inside the container filesystem disappears.

To preserve database contents, Docker volumes are used.

MySQL Container

↓

Volume

↓

Persistent Storage

Volumes ensure that

Database survives container recreation
Data survives image updates
Local development remains persistent

Without volumes, every restart would recreate an empty database.

2.7 Why mysql_data?

The project defines a named volume called mysql_data.

volumes:
  mysql_data:

This volume stores MySQL database files outside the container.

Benefits include

Persistent storage
Automatic reuse
Faster container recreation
Safe upgrades

Deleting the MySQL container does not delete the database.

Only removing the volume permanently erases the data.

2.8 Why init.sql?

📌 Figure 2.7 Database Initialization

When MySQL starts for the first time, Docker automatically executes SQL files placed inside

/docker-entrypoint-initdb.d/

The project uses this mechanism to initialize the database.

The initialization script creates

Database
Tables
Constraints
Indexes
Seed data (if required)

Because initialization happens automatically, new developers never need to manually import SQL files.

The database is ready immediately after the containers start.

2.9 Startup Order

📌 Figure 2.8 Container Startup Sequence

The startup process follows a dependency chain.

MySQL

↓

Redis

↓

Backend

↓

Worker

↓

Frontend

The backend depends on MySQL and Redis.

The worker depends on Redis.

The frontend depends on the backend.

Docker Compose uses depends_on to respect these dependencies during container startup.

However, depends_on only guarantees startup order—it does not guarantee that a service is fully initialized and ready to accept connections. For production systems, health checks are typically added to ensure dependent services wait until databases and caches are actually ready.

2.10 Port Mapping

📌 Figure 2.9 Docker Port Mapping

Each container exposes an internal port.

Docker maps those ports to the host machine.

Container	Internal Port	Host Port
Frontend	5173	5173
Backend	5000	5000
MySQL	3306	3306
Redis	6379	6379

This mapping allows services running inside isolated containers to be accessed from the host machine during development.

For example:

Visiting http://localhost:5173 opens the React frontend.
The frontend communicates with the backend at http://localhost:5000.
The backend connects internally to mysql:3306 and redis:6379 using Docker's internal network rather than localhost.
2.11 Running the Project

Once Docker Desktop is running and the repository has been cloned, launching the entire platform requires only a few commands.

git clone <repository-url>
cd workflow-engine
docker compose up --build

Docker Compose will:

Build the frontend and backend images.
Create the Docker network.
Create the persistent mysql_data volume (if it does not already exist).
Start the MySQL and Redis containers.
Start the backend service.
Start the BullMQ worker.
Start the React frontend.

After the containers are healthy, the application is ready to use.

Infrastructure Summary

The infrastructure layer is designed around four key principles:

Isolation: Each service runs in its own container with its own dependencies.
Reproducibility: Every developer runs the exact same environment using Docker Compose.
Persistence: Docker volumes ensure database data survives container recreation.
Scalability: The decoupled architecture allows services such as workers to be scaled independently in the future.
Next Chapter

The next chapter explores the Backend Architecture, covering how requests flow through controllers, services, repositories, queues, workers, the execution engine, and dynamic executors, ultimately explaining the complete lifecycle of a workflow execution from API request to completion.

Chapter 3
Backend Architecture

The backend is the core of the Workflow Engine. It handles authentication, workflow management, execution requests, database operations, and background processing. The architecture follows a layered design where each layer has a single responsibility, making the system modular, maintainable, and scalable.

3.1 Backend Architecture

📌 Figure 3.1 Backend Architecture

The backend consists of the following major components:

Routes – Define API endpoints.
Controllers – Handle incoming requests and responses.
Services – Contain business logic.
Repositories – Interact with the database.
Queue Layer – Pushes execution jobs to Redis.
Workers – Consume jobs from the queue.
Workflow Engine – Executes workflows.
Executors – Execute individual workflow steps.
3.2 Request Lifecycle

📌 Figure 3.2 API Request Flow

Whenever a client sends a request:

The request reaches an API route.
The controller validates the request.
The service performs business logic.
The repository interacts with MySQL.
The response is returned to the client.

For workflow execution, the service pushes a job into Redis instead of executing it immediately.

3.3 Repository Pattern

📌 Figure 3.3 Repository Layer

The project follows the Repository Pattern, where all database queries are isolated inside repository classes.

This provides:

Separation of concerns
Cleaner business logic
Easier testing
Better maintainability

Controllers never execute SQL queries directly.

3.4 Queue Layer

📌 Figure 3.4 Queue Architecture

Workflow execution is asynchronous.

Instead of executing workflows during an HTTP request, the backend:

Creates a workflow run.
Stores execution details.
Pushes a job into a BullMQ queue.
Returns an immediate response to the client.

This keeps the API fast and responsive.

3.5 Worker Layer

📌 Figure 3.5 Worker Flow

Workers continuously listen to Redis for new jobs.

When a job arrives, the worker:

Retrieves the workflow.
Starts the execution engine.
Updates execution status.
Stores results.
Marks the workflow as completed or failed.

Workers can run independently from the API server, allowing horizontal scaling.

3.6 Workflow Engine

📌 Figure 3.6 Workflow Execution Engine

The Workflow Engine is responsible for executing workflows.

Its responsibilities include:

Loading workflow definitions.
Sorting steps by execution order.
Selecting the appropriate executor.
Passing execution context.
Recording step results.
Handling failures.

The engine is generic and works with any workflow stored in the database.

3.7 Dynamic Executors

📌 Figure 3.7 Executor Architecture

Each workflow step is executed by a dedicated executor.

Examples include:

Delay Executor
HTTP Request Executor
Database Query Executor
Email Executor

Adding a new step type only requires implementing a new executor without changing the engine itself, following the Open/Closed Principle.

3.8 Execution Context

📌 Figure 3.8 Execution Context

The execution context stores information shared across workflow steps, such as:

Workflow ID
Run ID
Current step
Previous step outputs
Execution status

Executors use this context to access data produced by earlier steps.

3.9 Failure Handling

📌 Figure 3.9 Failure Handling Flow

If a step fails:

The failure is logged.
The workflow status is updated.
The remaining steps are skipped (or handled based on future retry logic).
The client can view the error from the execution history.

This ensures failures are isolated and traceable.

3.10 Backend Design Principles

The backend is built around several key principles:

Layered Architecture for separation of concerns.
Repository Pattern for database abstraction.
Asynchronous Processing using BullMQ and Redis.
Modular Executors for extensibility.
Transactional Operations for data consistency.
Scalable Workers for handling increased workloads.

These principles make the backend reliable, maintainable, and easy to extend.

Backend Summary

The backend is designed as a modular execution platform rather than a collection of hardcoded business processes. By combining layered architecture, asynchronous job processing, dynamic workflow execution, and reusable executors, the system can efficiently execute user-defined workflows while remaining scalable and maintainable.

Next Chapter

The next chapter explores the Database Design, covering the ER diagram, table relationships, transactions, indexing strategy, query optimization, and the data model that powers the Workflow Engine.

Chapter 4
Database Design

This chapter explains the database architecture that powers the Workflow Engine. It covers the ER diagram, table relationships, primary and foreign keys, UUID-based identification, JSON storage for step configurations and outputs, transaction management, and indexing strategies. It also discusses how transactions ensure data consistency during workflow creation, step modifications, and deletions, along with query optimization techniques used to improve performance.

Topics Covered

ER Diagram
Database Schema
Table Relationships
UUID Strategy
Foreign Keys
JSON Columns
Transactions
Rollback & Commit
Workflow Ordering
Indexing
Query Optimization
Chapter 5
Frontend Architecture

This chapter focuses on the React frontend and how users interact with the Workflow Engine. It explains the application's folder structure, component hierarchy, state management, API communication, and routing. It also walks through the complete user journey, from creating a workflow to monitoring its execution through the dashboard.

Topics Covered

React Architecture
Folder Structure
Component Tree
Dashboard
Workflow Builder
Execution History
API Integration
State Management
User Flow
UI Design Decisions
Chapter 6
Deep Dive

This chapter explores the advanced engineering concepts behind the project. It explains how the system handles execution reliability, idempotency, dynamic executor selection, execution context management, and future scalability. It also discusses architectural decisions that make the platform production-ready and capable of supporting distributed execution in the future.

Topics Covered

Recovery Mechanism
Idempotency
Execution Context
Dynamic Executors
Performance Optimizations
Horizontal Scaling
Worker Scaling
Future Kubernetes Support
Architectural Decisions
Chapter 7
Developer Guide

This chapter serves as a complete guide for developers who want to run, understand, or extend the project. It includes installation instructions, environment variable configuration, common troubleshooting steps, future improvements, design decisions, and interview questions based on the project. It also highlights lessons learned during development and suggests possible extensions for future versions.

Topics Covered

Installation
Environment Variables
Running the Project
Common Errors
Troubleshooting
Design Decisions
Future Improvements
Interview Questions
Lessons Learned
Possible Extensions
