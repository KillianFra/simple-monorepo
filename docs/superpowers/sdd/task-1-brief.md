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
