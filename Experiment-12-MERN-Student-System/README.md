# Experiment 12: MERN Student Management System

## Aim
Build a React student-management UI backed by an Express/MongoDB API, with Docker and Render configuration.

## Local setup
1. Start Docker Desktop, then from this folder run `docker compose up --build`.
2. Open `http://localhost:8080`. The API health check is at `http://localhost:5000/health`.
3. Add, list, update, and delete student records. Stop the stack with Ctrl+C and `docker compose down`.

Without Docker, start MongoDB separately, copy `backend/.env.example` to `backend/.env`, then run `npm install` and `npm start` in `backend/`. Set `MONGODB_URI` to your database URI. In another terminal run `npm install` and `npm run dev` in `frontend/`; the Vite app defaults to the local API.

## Deployment
The repository-root `render.yaml` defines a Docker-backed API and static frontend. Push the repository to your own GitHub account, create the Render Blueprint from that repository, and provide the private `MONGODB_URI` in Render's environment settings. The frontend URL and API URL are wired through Render service references. Never place database credentials in frontend variables or source control.

## API
| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | API/database health |
| GET | `/api/students` | List students |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Student fields: `rollNo`, `name`, `age`, and `branch`.

## Result
The UI reads persistent records from MongoDB through the API and supports create, list, update, and delete operations.


## Deployment link
frontend--https://fsd-workshop-i-experiments-8vpv.onrender.com
backend-- https://fsd-workshop-student-api.onrender.com
