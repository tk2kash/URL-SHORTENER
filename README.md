![Node.js](https://img.shields.io/badge/Node.js-22-green?style=flat-square&logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Fastify](https://img.shields.io/badge/Fastify-5.0-black?style=flat-square&logo=fastify)
![Redis](https://img.shields.io/badge/Redis-7.0-red?style=flat-square&logo=redis)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?style=flat-square&logo=docker)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Ready-blue?style=flat-square&logo=kubernetes)

# 🚀 Cloud-Native URL Shortener (Monorepo)

A high-performance system demonstrating **Microservice Architecture** and **DevOps** excellence.

## 🛠 Tech Stack & Learning Goals
- **Runtime:** Node.js 22 (using the latest ESM features).
- **Backend:** Fastify + Redis (focused on O(1) performance).
- **Frontend:** React + Vite (demonstrating shared types via workspaces).
- **Infrastructure:** Kubernetes (Kustomize) & Multi-stage Docker.
- **Observability:** Prometheus metrics & Grafana dashboarding.

## 🏗 System Architecture
This project uses a **Monorepo** structure to manage the full lifecycle of the application:
- `apps/api`: The core logic service.
- `apps/web`: The user interface.
- `packages/shared`: Common Zod schemas used by both frontend and backend.

## 🚦 Getting Started
1. `cp .env.example .env`
2. `npm install`
3. `npm run docker:up` # Launches Redis & Monitoring
4. `npm run dev` # Starts API and Web

