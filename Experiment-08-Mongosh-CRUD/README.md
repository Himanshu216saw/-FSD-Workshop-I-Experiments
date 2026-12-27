# Experiment 8: MongoDB CRUD Operations Using mongosh

## Aim
Insert five student documents, query ages greater than 20, update with `$set`, and delete one document.

## Run
Start MongoDB and execute:
```powershell
mongosh "mongodb://127.0.0.1:27017" --file crud.js
```

## Result
The script reports inserted/query/update/delete results and the final count. It first removes only records with its own `FSD08-` roll-number prefix, so repeating it does not duplicate the demo data or alter unrelated student records.
