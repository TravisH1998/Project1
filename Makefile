# Top-level Makefile for common workflows

.PHONY: install dev dev-backend dev-frontend dev-web build build-frontend build-web start start-backend start-frontend start-web stripe-webhook

install:
	@npm install

# Run backend and frontend together
dev:
	@npm run dev

dev-backend:
	@npm run dev:backend

dev-frontend:
	@npm run dev:frontend

dev-web:
	@npm run dev:web

# Build apps
build:
	@npm run build

build-frontend:
	@npm run build:frontend

build-web:
	@npm run build:web

# Start production servers
start:
	@npm run start

start-backend:
	@npm run start:backend

start-frontend:
	@npm run start:frontend

start-web:
	@npm run start:web

stripe-webhook:
	@npm run stripe:webhook
