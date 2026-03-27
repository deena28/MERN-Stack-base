# Docker Mini-Project

## Objective
Dockerize the MERN stack note-taking application.

## Steps

### 1. Build and run with Docker Compose
```bash
docker-compose up --build
```

### 2. Access the application
- App: http://localhost:3001
- MongoDB: localhost:27017
- Redis: localhost:6379

### 3. Useful commands
```bash
# View running containers
docker-compose ps

# View logs
docker-compose logs -f app

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild a single service
docker-compose build app
```

### 4. Creating the Dockerfile
The Dockerfile uses a multi-stage build:
1. **Builder stage**: Installs deps, compiles TypeScript, builds React
2. **Production stage**: Copies only compiled output + production deps

This keeps the final image small and secure.

## Deliverables
- A working `Dockerfile` with multi-stage build
- A `docker-compose.yml` orchestrating app + MongoDB + Redis
- Documentation of the commands used
