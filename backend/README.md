# Kenakata Backend

Separate Node.js, Express and TypeScript backend for the Kenakata marketplace.

## Environment Setup

Run the following commands from the repository root:

```bash
cp -n backend/.env.example backend/.env
cp -n backend/.env.test.example backend/.env.test
```

## Environment Configuration

| Variable | Development | Test |
| --- | --- | --- |
| NODE_ENV | development | test |
| HOST | 127.0.0.1 | 127.0.0.1 |
| PORT | 4000 | 4001 |

Development uses `backend/.env`.

Testing uses `backend/.env.test`.

Environment files must be loaded explicitly by the backend runtime or its test runner.

Existing process environment variables take precedence over values loaded from Node.js environment files.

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

- Workspace package created.
- Development and test environment conventions defined.
- Express server implementation pending.
- PostgreSQL configuration pending.
- Runtime configuration validation pending.
- Automated test infrastructure pending.
