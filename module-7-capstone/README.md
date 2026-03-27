# Module 7: Capstone Project

## Objective

Design and implement a scalable full-stack web application that addresses a real-world problem, incorporating the technologies and patterns learned throughout the course — all using TypeScript.

## Requirements

### Technical Requirements
- **Frontend**: React with TypeScript, React Router, Redux Toolkit
- **Backend**: Node.js + Express with TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT-based auth with secure password hashing
- **At least 2** of the following advanced features:
  - Redis caching
  - Redis session management
  - RabbitMQ background job processing
  - WebSocket real-time features
  - Webhook integrations
- **Deployment**: Dockerized with docker-compose (Kubernetes is a bonus)

### Project Structure
```
capstone-project/
├── client/          # React + TypeScript frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── hooks.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── tsconfig.json
├── server/          # Express + TypeScript backend
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── docker-compose.yml
├── Dockerfile
├── README.md
└── package.json
```

## Suggested Project Ideas

### 1. Task Management Platform (like Trello/Jira)
- Kanban boards with drag-and-drop
- Real-time collaboration via WebSockets
- Email notifications via RabbitMQ
- Redis caching for board data

### 2. E-Commerce Marketplace
- Product listings with search and filters
- Shopping cart and checkout flow
- Order processing via RabbitMQ queues
- Redis caching for product catalog

### 3. Real-Time Chat Application
- Multiple chat rooms/channels
- WebSocket-based messaging
- Message history in MongoDB
- File sharing capabilities

### 4. Learning Management System (LMS)
- Course creation and enrollment
- Quiz/assessment engine
- Progress tracking
- Real-time notifications

### 5. Social Media Dashboard
- Post creation with rich content
- Follow/feed system
- Real-time notifications via WebSockets
- Content caching with Redis

## Evaluation Criteria

| Criteria | Weight | Description |
|----------|--------|-------------|
| Code Quality | 25% | Clean code, TypeScript usage, proper typing, project structure |
| Functionality | 25% | All required features working correctly |
| Scalability | 20% | Use of caching, queues, and performance optimization |
| Advanced Features | 15% | Integration of at least 2 advanced technologies |
| Documentation | 10% | README, API docs, setup instructions |
| Presentation | 5% | Clear demo and explanation of architecture |

## Timeline

| Week | Milestone |
|------|-----------|
| 1 | Project ideation, team formation, architecture design |
| 2 | Backend API development (models, routes, auth) |
| 3 | Frontend development (components, pages, state) |
| 4 | Advanced features integration (Redis, RabbitMQ, WebSockets) |
| 5 | Docker deployment, testing, bug fixes |
| 6 | Final polishing, documentation, presentation |

## Deliverables

1. **Source code** in a GitHub repository with clean commit history
2. **README.md** with setup instructions, architecture overview, and API documentation
3. **Docker Compose** file for one-command deployment
4. **Live demo** or recorded walkthrough
5. **Architecture diagram** explaining the system design
