# Kubernetes Deployment

## Objective
Deploy the Dockerized MERN stack application on a Kubernetes cluster.

## Prerequisites
- Docker Desktop with Kubernetes enabled, or Minikube
- `kubectl` CLI installed

## Steps

### 1. Create secrets
```bash
kubectl create secret generic mern-secrets \
  --from-literal=mongodb-uri=mongodb://mongodb-service:27017/mern-notes \
  --from-literal=jwt-secret=your-secret-here
```

### 2. Build the Docker image
```bash
docker build -t mern-note-app:latest -f ../docker/Dockerfile ../../module-4-mern-integration
```

### 3. Apply Kubernetes manifests
```bash
kubectl apply -f k8s/mongo-deployment.yaml
kubectl apply -f k8s/app-deployment.yaml
kubectl apply -f k8s/app-service.yaml
```

### 4. Verify deployment
```bash
kubectl get pods
kubectl get services
kubectl logs -l app=mern-note-app
```

### 5. Scale the application
```bash
kubectl scale deployment mern-note-app --replicas=3
```

### 6. Access the app
```bash
# If using Minikube:
minikube service mern-note-app-service

# If using Docker Desktop, access at:
# http://localhost (port 80 maps to 3001)
```

## Deliverables
- Kubernetes manifest files (Deployment, Service, PVC)
- Demonstration of scaling replicas
- Screenshot or log showing healthy pod status
