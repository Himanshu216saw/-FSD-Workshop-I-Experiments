# Experiment 5: GET, POST, PUT and DELETE Routes

## Aim
Implement in-memory student CRUD endpoints using Node's built-in HTTP module.

## Run and test
```powershell
node server.js
```
Use `http://localhost:3000/students`. POST a JSON student with `name` and `age`; use its returned `id` in PUT and DELETE requests. The initial sample data and changes exist only while the server is running.

## Result
GET lists students; POST creates with 201; PUT updates; DELETE removes. Invalid JSON/data returns 400, missing students/routes return 404.
