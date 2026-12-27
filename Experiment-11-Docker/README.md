# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Aim
Build and run a Node.js student API container connected to MongoDB using Docker Compose.

## Run
Install Docker Desktop, then in this folder:
```powershell
docker compose up --build
```
Verify `http://localhost:3000/health` returns `{"status":"ok"}`. Stop with Ctrl+C, then run `docker compose down`.

## Result
The API and MongoDB run as separate services on a private Compose network. Persistent MongoDB data is stored in a named volume. No credentials are embedded in the image.
