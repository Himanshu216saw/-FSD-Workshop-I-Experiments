# Experiment 4: Basic GraphQL API

## Aim
Define a GraphQL `Student` type and query sample student data through Express.

## Install and run
```powershell
npm install
npm start
```
Open `http://localhost:4000/graphql` and run:
```graphql
query {
  students { id name age branch }
  student(id: "1") { name branch }
}
```

## Result
The GraphiQL response contains the requested fields from the two in-memory student records.
