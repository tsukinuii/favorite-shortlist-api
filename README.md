# Favorite Shortlist API

This project is a backend API for managing user favorite (shortlist) items.
It is created as part of a coding assessment.

## Overview

This API allows users to:
- Add a property to their favorite list
- Remove a property from their favorite list
- View all favorite properties of a user

The focus of this project is backend architecture, clean code,
and clear separation of responsibilities.

## Architecture Overview

This project follows Clean Architecture principles.
The codebase is separated into clear layers with different responsibilities.

src/
├── domain/          # Business entities and contracts
├── application/     # Use cases and business logic
├── infrastructure/  # Database and external implementations
├── interfaces/      # HTTP controllers and DTOs
├── modules/         # Dependency wiring (composition root)
└── app.module.ts    # Root module

### Domain Layer

The domain layer contains core business entities and interfaces.
It does not depend on any framework or external technology.

Example:
- Favorite entity
- FavoriteRepository interface

### Application Layer

The application layer contains business use cases.
It coordinates domain logic but does not know how data is stored
or how requests are delivered.

Example:
- FavoriteService

### Infrastructure Layer

The infrastructure layer handles database access and external tools.
It implements repository interfaces defined in the domain layer.

Example:
- TypeORM entities
- Repository implementations

### Interface Layer (HTTP)

The interface layer handles HTTP requests and responses.
It validates input data and calls application services.
No business logic is placed in this layer.

Example:
- Controllers
- DTOs

### Modules (Composition Root)

Modules are responsible for wiring dependencies together.
This is the only place that knows all layers.

## User Identification

According to the assessment requirements, no authentication system is implemented.

Users are identified by a simple string identifier, such as:
- user-1
- user-2

This identifier is provided by the frontend and used to track
favorite ownership.
No user management or user database is included.
In a real-world system, this identifier would usually come from
an authentication token or an external user service.

## API Design Decisions

Adding and removing favorites are implemented as separate actions.
They represent different business intents.

The API is designed to be idempotent:
- Adding an already favorited property returns success: false
- Removing a non-existing favorite also returns success: false

These cases are not treated as errors.

## Error Handling

Basic error handling is implemented for this project.

### Input Validation
- Missing or invalid input is validated using DTOs
- Invalid requests return HTTP 400 Bad Request

### System Errors
- Unexpected failures (such as database errors) are handled
  by the framework default behavior
- These errors result in HTTP 500 Internal Server Error

Business rule violations are returned as normal responses,
not as HTTP errors.

## Tech Stack

- Node.js
- NestJS
- TypeScript
- TypeORM
- SQLite