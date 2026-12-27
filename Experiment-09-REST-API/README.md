# Experiment 9: REST API Using Express and MongoDB

## Aim
Implement student CRUD endpoints using Express, Mongoose, and an environment-based MongoDB URI.

## Setup and run
```powershell
npm install
Copy-Item .env.example .env
```
Set `MONGODB_URI` in `.env` to your local MongoDB or Atlas URI, then:
```powershell
npm start
```

## Endpoints
| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/students` | Create a student (201) |
| GET | `/students` | List students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

Student fields are `rollNo`, `name`, `age`, and `branch`. Send JSON. Invalid data/IDs return 400, missing students return 404. Never commit `.env`.
