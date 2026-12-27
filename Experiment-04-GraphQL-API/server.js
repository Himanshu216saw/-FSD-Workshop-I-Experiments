import express from "express";
import { buildSchema } from "graphql";
import { graphqlHTTP } from "express-graphql";

const students = [
  { id: "1", name: "Aarav", age: 20, branch: "ECE" },
  { id: "2", name: "Diya", age: 21, branch: "ECE" },
];

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

const root = {
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id) ?? null,
};

const app = express();
app.use("/graphql", graphqlHTTP({ schema, rootValue: root, graphiql: true }));

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`GraphQL API running at http://localhost:${port}/graphql`));
