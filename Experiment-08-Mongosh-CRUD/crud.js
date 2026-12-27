const studentsDb = db.getSiblingDB("studentDB");
const students = studentsDb.students;
const demoPrefix = "FSD08-";

students.deleteMany({ rollNo: { $regex: `^${demoPrefix}` } });

const inserted = students.insertMany([
  { rollNo: "FSD08-101", name: "Aarav", age: 19, branch: "ECE" },
  { rollNo: "FSD08-102", name: "Diya", age: 21, branch: "ECE" },
  { rollNo: "FSD08-103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "FSD08-104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "FSD08-105", name: "Rohan", age: 23, branch: "IT" },
]);
print(`Inserted ${Object.keys(inserted.insertedIds).length} student records.`);

print("Students older than 20:");
students.find({ rollNo: { $regex: `^${demoPrefix}` }, age: { $gt: 20 } }).forEach(printjson);

print("Update result:");
printjson(students.updateOne({ rollNo: "FSD08-102" }, { $set: { age: 22 } }));
print("Updated student:");
printjson(students.findOne({ rollNo: "FSD08-102" }));

print("Delete result:");
printjson(students.deleteOne({ rollNo: "FSD08-105" }));
print(`Remaining demo records: ${students.countDocuments({ rollNo: { $regex: `^${demoPrefix}` } })}`);
