# Addressbook (Dockerized Node.js sample)

This project is a complete assignment submission for "Dockerizing a Node.js Web Application".
It includes:

- Express-based Node.js app (routes, DB model)
- PostgreSQL via Docker Compose
- Dockerfile and .dockerignore
- PM2 `processes.json` for production process management
- Jest tests for DB (database.test.js)
- docker-compose.ci.yml for CI usage (pulls image from Docker Hub)
- Instructions below to run locally and with Docker Compose

## Quick local run (no Docker)
1. Install Node.js and PostgreSQL locally.
2. `npm install`
3. Set environment variables if needed, or use default (postgres, empty password)
4. `npm run migrate`
5. `npm start`
6. Visit `http://localhost:3000/persons/all` (will error if DB not present)

## Run with Docker Compose (recommended)
1. Build and start services:
   ```bash
   docker compose up --build -d
   ```
2. Run migrations (create tables):
   ```bash
   docker compose run addressbook npm run migrate
   ```
3. Start app (already started by compose) and test:
   ```bash
   curl -X PUT -d "firstName=Bobbie&lastName=Draper" localhost:3000/persons
   curl localhost:3000/persons/all
   ```

## Running tests inside Docker Compose
```bash
docker compose run addressbook npm test
```

## CI (Semaphore) notes
- Add Docker Hub credentials as secrets (DOCKER_USERNAME, DOCKER_PASSWORD)
- Use `docker-compose.ci.yml` to run integration tests that pull the built image
- You can speed up builds by using `registry.semaphoreci.com/node:16` as base image in CI

## Files included
See repository root for source files.

