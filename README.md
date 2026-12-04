<div align="center">

# 💸 MavPay

### A Modern Full-Stack Fintech Payment Platform

![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?logo=kubernetes&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)

**MavPay** is a full-stack, containerized payment application featuring a **React** frontend, **Spring Boot** backend, and **MongoDB** database, orchestrated with **Docker Compose** under the `mavpay` container stack, **Kubernetes** manifests, and **GitHub Actions CI/CD**.

---

</div>

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        MavPay Platform                          │
├─────────────┬──────────────────────┬────────────────────────────┤
│   Frontend  │      Backend         │        Database            │
│  React+Vite │  Spring Boot (Java)  │       MongoDB 6.0          │
│  Nginx Srv  │  REST API + Health   │   Payment & Card Store     │
│  Port: 80   │  Port: 8082          │   Port: 27017              │
└──────┬──────┴──────────┬───────────┴────────────┬───────────────┘
       │    Nginx Reverse Proxy                   │
       └─────────────── /api/* ──────────────────►│
                                                  │
┌─────────────────────────────────────────────────┴───────────────┐
│                    Docker / Kubernetes                           │
│       Docker Compose (mavpay stack) │ Minikube (K8s Cluster)    │
└─────────────────────────────────────────────────────────────────┘
```

## ✨ Features

| Feature | Description |
|---------|-------------|
| 💳 **Cards Management** | Create, preview, update, and delete payment cards with custom limits |
| 💸 **Send Money** | Initiate transfers linked to a card holder with automatic limit validation |
| 📊 **Transaction Ledger** | Real-time transaction records synced with MongoDB |
| 🔄 **Refund System** | One-click refund that restores the refunded amount back to the card limit |
| 🔔 **Notifications Feed** | Automated alerts for transfers and refunds stored in MongoDB |
| 🩺 **Health Monitoring** | Built-in `/api/health` endpoint for liveness & readiness probes |
| 🐳 **Docker Desktop Ready** | Three containers (`mavpay-gui`, `mavpay-backend`, `mavpay-mongo`) grouped under the `mavpay` stack |
| ☸️ **K8s Ready** | Kubernetes manifests with NodePort services & health probes |

## 📁 Project Structure

```
MavPay/
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Actions CI/CD pipeline
├── k8s/
│   ├── backend.yaml              # Backend Deployment + Service
│   ├── gui.yaml                  # GUI Deployment + Service
│   └── mongo.yaml                # MongoDB Deployment + Service
├── payment-service/              # Spring Boot Backend (Java 17)
│   ├── src/main/java/com/payment/app/
│   │   ├── controller/           # REST Controllers (Cards, Payments, Messages, Health)
│   │   ├── service/              # Business Logic
│   │   ├── model/                # MongoDB Documents
│   │   ├── repository/           # Spring Data MongoDB Repositories
│   │   ├── dto/                  # Data Transfer Objects
│   │   ├── exception/            # Global Exception Handling
│   │   └── config/               # CORS & Web Config
│   ├── Dockerfile
│   └── pom.xml
├── payment-gui/                  # React + Vite Frontend
│   ├── src/
│   │   ├── App.jsx               # Main Financial Dashboard
│   │   └── index.css             # Warm Finance Design System
│   ├── nginx.conf                # Nginx reverse proxy config
│   ├── Dockerfile                # Multi-stage build (Node → Nginx)
│   └── package.json
├── .env                          # Port & Compose project configuration
├── docker-compose.yml            # Local orchestration under `mavpay` stack
└── README.md
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8, CSS, Nginx |
| **Backend** | Java 17, Spring Boot 3, Maven |
| **Database** | MongoDB 6.0 |
| **Containerization** | Docker (Multi-stage builds) |
| **Orchestration** | Docker Compose (`mavpay` stack) & Kubernetes (Minikube) |
| **CI/CD** | GitHub Actions |

## 🚀 Quick Start & How to Run

### Method 1: Docker Compose & Docker Desktop (Recommended)

`docker-compose.yml` defines the top-level **`mavpay`** stack (`COMPOSE_PROJECT_NAME=mavpay`) containing all **3 containers**:
1. `mavpay-mongo` — MongoDB 6.0 (`mavpaydb`)
2. `mavpay-backend` — Spring Boot REST API
3. `mavpay-gui` — React + Nginx GUI

```bash
# Build images and start all 3 containers under the "mavpay" stack
docker compose up -d --build

# View running containers
docker compose ps

# Stop services (keeps MongoDB volume data)
docker compose down
```

Once started, open **Docker Desktop → Containers**, expand **`mavpay`**, and you can start/stop/restart all three containers together with a single click.

**Access the app:**
- **Frontend GUI:** http://localhost:3000
- **Backend API:** http://localhost:8082/api/payments
- **Health Check:** http://localhost:8082/api/health

> 💡 **Port Conflict / Customization Note:**  
> If ports `3000`, `8082`, or `27017` are already in use on your PC, edit `.env` (e.g., `GUI_PORT=3001`) and re-run `docker compose up -d`.

---

### Method 2: Direct Docker CLI

```bash
# 1. Build backend and GUI images locally
docker build -t mavpay-backend:latest ./payment-service
docker build -t mavpay-gui:latest ./payment-gui

# 2. Create custom Docker bridge network
docker network create mavpay

# 3. Run MongoDB database container
docker run -d --name mavpay-mongo --network mavpay -p 27017:27017 -e MONGO_INITDB_DATABASE=mavpaydb mongo:6.0

# 4. Run Spring Boot Backend container
docker run -d --name mavpay-backend --network mavpay -p 8082:8082 -e SPRING_DATA_MONGODB_URI=mongodb://mavpay-mongo:27017/mavpaydb mavpay-backend:latest

# 5. Run React GUI Frontend container
docker run -d --name mavpay-gui --network mavpay -p 3000:80 mavpay-gui:latest
```

---

### Method 3: Kubernetes (Minikube)

```bash
minikube start
kubectl apply -f k8s/
kubectl get pods
minikube service gui
```

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/cards` | List all cards |
| `POST` | `/api/cards` | Create a card |
| `PUT` | `/api/cards/{id}` | Update a card |
| `DELETE` | `/api/cards/{id}` | Delete a card |
| `GET` | `/api/payments` | List all payments |
| `GET` | `/api/payments/{id}` | Get payment by transaction ID |
| `POST` | `/api/payments/initiate` | Initiate a payment |
| `POST` | `/api/payments/{id}/process?success=true` | Process a payment |
| `POST` | `/api/payments/{id}/refund` | Refund a payment & restore card limit |
| `GET` | `/api/messages` | List notification messages |
