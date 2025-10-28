# AbdulSalam_Docker_Assignment

This folder contains the complete assignment for _Dockerizing a Node.js Web Application_,
based on the tutorial you provided. It includes:

- `addressbook/` — full Node.js + Express app (source, routes, tests)
- `Dockerfile`, `.dockerignore`
- `docker-compose.yml` (local) and `docker-compose.ci.yml` (CI)
- `processes.json` (PM2 configuration)
- `.semaphore/semaphore.yml` — Semaphore CI pipeline (build, test, push)
- `REPORT.pdf` — short report
- `commands.txt` — all useful commands
- `test_output.txt` — sample Jest output

## How to run locally (recommended)
1. Ensure Docker and Docker Compose are installed.
2. From this folder run:
   ```bash
   docker compose up --build -d
   docker compose run addressbook npm run migrate
   ```
3. Test the API:
   ```bash
   curl -X PUT -d "firstName=Bobbie&lastName=Draper" localhost:3000/persons
   curl localhost:3000/persons/all
   ```

## Semaphore CI setup
1. Create a project in Semaphore and connect your GitHub repo.
2. In the project Settings → Secrets, add a secret named `dockerhub` or add `DOCKER_USERNAME` and `DOCKER_PASSWORD`.
3. The provided `.semaphore/semaphore.yml` will:
   - Build the Docker image (using cache if available)
   - Push it to Docker Hub as `${DOCKER_USERNAME}/dockerizing-nodejs-addressbook:latest`
   - Run the integration tests via `docker-compose.ci.yml`

## Files of interest
- `addressbook/Dockerfile` — app image
- `docker-compose.yml` — local compose setup
- `docker-compose.ci.yml` — used by CI (pulls image)
- `.semaphore/semaphore.yml` — CI pipeline
