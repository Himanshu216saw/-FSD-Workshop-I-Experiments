# Experiment 7: MongoDB Database and Collection Setup

## Aim
Create `studentDB.students` and insert a sample document using mongosh.

## Run
Start a local MongoDB service or use your Atlas connection, then run:
```powershell
mongosh "mongodb://127.0.0.1:27017" --file setup.js
```
For Atlas, replace the URI with your own connection string. Do not save credentials in this folder.

## Result
The script switches to `studentDB`, creates `students` if needed, inserts a demonstration document only if it is absent, and displays it.
