const studentsDb = db.getSiblingDB("studentDB");

if (!studentsDb.getCollectionNames().includes("students")) {
  studentsDb.createCollection("students");
}

studentsDb.students.updateOne(
  { rollNo: "FSD07-DEMO" },
  {
    $setOnInsert: {
      rollNo: "FSD07-DEMO",
      name: "Aarav Sharma",
      age: 20,
      branch: "ECE",
    },
  },
  { upsert: true },
);

print("Database: studentDB");
print(`Collections: ${studentsDb.getCollectionNames().join(", ")}`);
printjson(studentsDb.students.findOne({ rollNo: "FSD07-DEMO" }));
