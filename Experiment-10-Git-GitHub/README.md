# Experiment 10: Version Control and GitHub Submission

## Aim
Use Git commits and a GitHub remote to submit a clean, documented Node.js/MongoDB project without secrets.

## Procedure
The root of this workshop folder is the repository. From its root, inspect changes with `git status`, stage only the completed experiment, and commit it before moving on:

```powershell
git add Experiment-01-Event-Loop
git commit -m "Experiment 01: Node.js event loop"
```

Repeat with the corresponding folder after each experiment. After creating an empty GitHub repository, configure its URL and push:

```powershell
git remote add origin https://github.com/<YOUR-USERNAME>/FSD-Workshop-I-Experiments.git
git branch -M main
git push -u origin main
```

If a remote is already configured, inspect it with `git remote -v` rather than adding another. Check `git status --ignored` and verify `.env` and `node_modules` are ignored before pushing. Never put a real password or API key in a commit or command history.

## Result
The repository contains documented source folders and a chronological commit history. GitHub publishing requires your own account and repository URL.
