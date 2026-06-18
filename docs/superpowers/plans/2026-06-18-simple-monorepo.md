# Simple Monorepo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a simple monorepo with a pure HTML frontend and a Node.js backend, wired up with Docker Compose and a GitHub Actions workflow that runs on PRs targeting main.

**Architecture:** Two independent services — an nginx-served HTML frontend and a bare Node.js HTTP server backend — each containerized with their own Dockerfile, orchestrated via docker-compose. A GitHub Actions workflow builds and starts both services on every pull request to main.

**Tech Stack:** HTML, Node.js (built-in `http` module, no npm), nginx (alpine), Docker Compose v3.8, GitHub Actions.

## Global Constraints

- No npm / no package.json — backend uses only Node.js built-ins
- Docker images use alpine variants to stay light
- docker-compose.yml uses version `"3.8"`
- GitHub Actions workflow file: `.github/workflows/pr-check.yml`
- All ports exposed locally: frontend → 8080, backend → 3000

---

## File Map

| File | Responsibility |
|------|---------------|
| `frontend/index.html` | Static HTML page |
| `frontend/Dockerfile` | nginx:alpine serving `index.html` on port 80 |
| `backend/server.js` | Node.js HTTP server replying on port 3000 |
| `backend/Dockerfile` | node:alpine running `server.js` |
| `docker-compose.yml` | Orchestrates both services |
| `.github/workflows/pr-check.yml` | CI: build + start services on PR to main |
| `.gitignore` | Ignore OS / editor noise |

---

### Task 1: Git init + .gitignore

**Files:**
- Create: `.gitignore`

- [ ] **Step 1: Initialise git**

```bash
cd C:/Users/frava/Documents/Ynov/simple-monorepo
git init
```

Expected output: `Initialized empty Git repository in .../simple-monorepo/.git/`

- [ ] **Step 2: Create .gitignore**

```gitignore
# OS
.DS_Store
Thumbs.db

# Editor
.vscode/
.idea/

# Docker
*.log
```

- [ ] **Step 3: Verify**

```bash
git status
```

Expected: `.gitignore` listed as untracked.

---

### Task 2: Frontend (HTML + Dockerfile)

**Files:**
- Create: `frontend/index.html`
- Create: `frontend/Dockerfile`

**Produces:** `frontend` Docker image serving HTML on container port 80, exposed host port 8080.

- [ ] **Step 1: Create `frontend/index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Simple Monorepo — Frontend</title>
  <style>
    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #f0f4f8; }
    .card { background: #fff; padding: 2rem 3rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.12); text-align: center; }
    h1 { color: #2d3748; margin-bottom: .5rem; }
    p  { color: #718096; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Frontend</h1>
    <p>Simple monorepo — pure HTML served by nginx.</p>
  </div>
</body>
</html>
```

- [ ] **Step 2: Create `frontend/Dockerfile`**

```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
EXPOSE 80
```

- [ ] **Step 3: Verify image builds**

```bash
docker build -t monorepo-frontend ./frontend
```

Expected: `Successfully built ...` (or `FINISHED` in BuildKit output).

---

### Task 3: Backend (server.js + Dockerfile)

**Files:**
- Create: `backend/server.js`
- Create: `backend/Dockerfile`

**Produces:** `backend` Docker image running Node.js HTTP server on container port 3000, exposed host port 3000.

- [ ] **Step 1: Create `backend/server.js`**

```js
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok', message: 'Backend is running' }));
});

server.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
```

- [ ] **Step 2: Create `backend/Dockerfile`**

```dockerfile
FROM node:alpine
WORKDIR /app
COPY server.js .
EXPOSE 3000
CMD ["node", "server.js"]
```

- [ ] **Step 3: Verify image builds**

```bash
docker build -t monorepo-backend ./backend
```

Expected: `Successfully built ...`

---

### Task 4: Docker Compose

**Files:**
- Create: `docker-compose.yml`

**Consumes:** `frontend/Dockerfile` (port 80), `backend/Dockerfile` (port 3000)

- [ ] **Step 1: Create `docker-compose.yml`**

```yaml
version: "3.8"

services:
  frontend:
    build: ./frontend
    ports:
      - "8080:80"

  backend:
    build: ./backend
    ports:
      - "3000:3000"
```

- [ ] **Step 2: Verify compose builds both services**

```bash
docker-compose build
```

Expected: Both `frontend` and `backend` build successfully with no errors.

- [ ] **Step 3: Smoke test**

```bash
docker-compose up -d
curl http://localhost:3000
docker-compose down
```

Expected `curl` output: `{"status":"ok","message":"Backend is running"}`

---

### Task 5: GitHub Actions workflow (PR to main)

**Files:**
- Create: `.github/workflows/pr-check.yml`

- [ ] **Step 1: Create workflow directory**

```bash
mkdir -p .github/workflows
```

- [ ] **Step 2: Create `.github/workflows/pr-check.yml`**

```yaml
name: PR Check — Docker Compose

on:
  pull_request:
    branches:
      - main

jobs:
  build-and-start:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Build services
        run: docker-compose build

      - name: Start services
        run: docker-compose up -d

      - name: Health-check backend
        run: |
          sleep 3
          curl --fail http://localhost:3000

      - name: Tear down
        if: always()
        run: docker-compose down
```

- [ ] **Step 3: Verify YAML is valid**

```bash
# requires 'yq' or python
python -c "import yaml, sys; yaml.safe_load(open('.github/workflows/pr-check.yml'))" && echo "YAML OK"
```

Expected: `YAML OK`

---

### Task 6: Initial commit

- [ ] **Step 1: Stage all files**

```bash
git add .gitignore frontend/ backend/ docker-compose.yml .github/
```

- [ ] **Step 2: Commit**

```bash
git commit -m "chore: initial monorepo scaffold (frontend, backend, docker-compose, CI)"
```

- [ ] **Step 3: Create main branch**

```bash
git branch -M main
```

- [ ] **Step 4: Verify git log**

```bash
git log --oneline
```

Expected: One commit line with the message from Step 2.
