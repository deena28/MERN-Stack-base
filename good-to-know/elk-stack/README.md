# ELK Stack Logging

## Objective
Implement Elasticsearch + Logstash + Kibana logging for the note-taking application.

## Setup

### 1. Start the ELK stack
```bash
docker-compose up -d
```

### 2. Start the application
```bash
cd app
npm install
npm run dev
```

### 3. Access Kibana
Open http://localhost:5601 and create an index pattern: `mern-notes-logs-*`

### 4. Generate logs
```bash
# Create some logs by hitting the API
curl http://localhost:3001/api/notes
curl -X POST http://localhost:3001/api/notes -H "Content-Type: application/json" -d '{"title":"Test","content":"Hello"}'
curl http://localhost:3001/api/error-test
```

### 5. Explore in Kibana
- Go to Discover to see raw logs
- Build visualizations (request counts, error rates, response times)
- Create a dashboard

## Architecture
```
App (Winston) --> Logstash (TCP:5000) --> Elasticsearch --> Kibana
```

## Deliverables
- Working ELK stack via Docker Compose
- Application sending structured JSON logs to Logstash
- At least one Kibana dashboard showing usage patterns
