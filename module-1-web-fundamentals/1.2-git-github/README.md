# Mini-Project: Git & GitHub Basics

## Objective

Set up a GitHub repository for the portfolio website and demonstrate basic Git commands.

## Instructions

### 1. Initialize a Git Repository

```bash
cd ../1.1-portfolio-website
git init
```

### 2. Create a `.gitignore`

```
node_modules/
dist/
```

### 3. Stage and Commit

```bash
git add .
git commit -m "Initial commit: portfolio website"
```

### 4. Push to GitHub

```bash
# Create a new repository on GitHub, then:
git remote add origin https://github.com/<your-username>/portfolio-website.git
git branch -M main
git push -u origin main
```

### 5. Practice Collaboration

```bash
# Clone the repo on another machine or directory
git clone https://github.com/<your-username>/portfolio-website.git

# Make changes, then:
git add .
git commit -m "Update portfolio content"
git push

# Pull changes from remote
git pull origin main
```

## Key Git Commands to Practice

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `git init`           | Initialize a new Git repository      |
| `git clone <url>`    | Clone a remote repository            |
| `git add .`          | Stage all changes                    |
| `git commit -m "…"`  | Commit staged changes                |
| `git push`           | Push commits to remote               |
| `git pull`           | Pull latest changes from remote      |
| `git status`         | Check working tree status            |
| `git log --oneline`  | View commit history                  |
| `git branch`         | List/create branches                 |
| `git checkout -b`    | Create and switch to a new branch    |

## Deliverables

- A public GitHub repository containing the portfolio website
- At least 5 meaningful commits demonstrating proper Git workflow
- A properly configured `.gitignore` file
