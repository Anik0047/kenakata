# Kenakata Backend

Separate Node.js, Express and TypeScript backend for the
Kenakata marketplace.

## Technology Stack

- Node.js
- Express
- TypeScript
- pnpm
- ECMAScript Modules (ESM)

## Project Structure

```text
backend/
├── src/
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
├── .env.test
├── .env.test.example
├── package.json
├── tsconfig.json
└── README.md
```

The `dist/` directory is generated during compilation
and is excluded from version control.

## Application Architecture

- `src/app.ts`: Creates and configures the Express
  application, middleware and routes.
- `src/server.ts`: Reads runtime configuration and
  starts the HTTP server.

Application creation is separated from server startup
to improve maintainability, reusability and testability.

## Environment Setup

Run the following commands from the repository root:

```bash
cp -n backend/.env.example backend/.env
cp -n backend/.env.test.example backend/.env.test
```

## Environment Configuration

| Variable | Development | Test      |
| -------- | ----------- | --------- |
| NODE_ENV | development | test      |
| HOST     | 127.0.0.1   | 127.0.0.1 |
| PORT     | 4000        | 4001      |

Development uses `backend/.env`.

Testing uses `backend/.env.test`.

Environment files must be loaded explicitly by the
backend runtime or its test runner.

Existing process environment variables take precedence
over values loaded from Node.js environment files.

## Available Commands

Run all commands from the repository root.

### Start Development Server

```bash
pnpm --filter @kenakata/backend dev
```

Runs TypeScript directly using Node.js with watch mode
and loads the development environment file.

### Type Checking

```bash
pnpm --filter @kenakata/backend typecheck
```

Checks TypeScript types without generating JavaScript.

### Build Backend

```bash
pnpm --filter @kenakata/backend build
```

Compiles TypeScript source files into the `backend/dist/`
directory.

### Start Compiled Server

```bash
NODE_ENV=production HOST=127.0.0.1 PORT=4000 pnpm --filter @kenakata/backend start
```

Runs the compiled JavaScript application using Node.js.

Stop the development server before starting the compiled
server on the same host and port.

## API Endpoints

Base URL: `http://127.0.0.1:4000`

| Method | Endpoint | Description                             |
| ------ | -------- | --------------------------------------- |
| GET    | /        | Returns the API identification response |

### Example Request

```bash
curl -i http://127.0.0.1:4000/
```

### Example Response

HTTP Status: `200 OK`

```json
{
  "message": "Kenakata API"
}
```

Each request receives a generated UUID through the
`X-Request-Id` response header.

## Middleware

- Request ID generation
- JSON request body parsing

## Security Foundation

- Express `X-Powered-By` header disabled.
- Actual environment files excluded from version control.
- Generated request identifiers for future request correlation.

## Secret Management

- Never commit actual environment files.
- Commit only safe environment templates.
- Never include real credentials in example files.
- Never expose backend secrets to the frontend.
- Never log passwords, tokens or database credentials.
- Use separate databases and credentials for each environment.
- Supply production secrets through the deployment environment.
- Rotate credentials immediately if they are exposed.

## Implementation Status

### Implemented

- Backend workspace package.
- Development and test environment conventions.
- Express application factory.
- HTTP server entry point.
- TypeScript configuration.
- Request ID middleware.
- JSON body parsing middleware.
- Root API endpoint.
- Development and compiled server execution.

### Pending

- Runtime environment validation.
- Health check endpoint.
- Server startup error handling.
- Centralized error handling.
- Graceful shutdown.
- Backend-specific linting.
- Automated test infrastructure.
- PostgreSQL configuration.
- Structured logging and request correlation.
- Authentication and authorization.
