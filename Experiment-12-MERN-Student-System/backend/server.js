import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";

const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI must be set in the environment");
}

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0, validate: Number.isInteger },
    branch: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

const Student = mongoose.model("MernStudent", studentSchema);
const app = express();
const configuredOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const clientOrigin = /^https?:\/\//.test(configuredOrigin)
  ? configuredOrigin
  : `https://${configuredOrigin}`;
app.use(cors({ origin: clientOrigin }));
app.use(express.json({ limit: "100kb" }));

app.get("/", (_request, response) => {
  response.send("Student Management API is running successfully!");
});

app.get("/health", (_request, response) => {
  response.status(mongoose.connection.readyState === 1 ? 200 : 503).json({
    status: mongoose.connection.readyState === 1 ? "ok" : "unavailable",
  });
});

app.get("/api/students", async (_request, response, next) => {
  try {
    response.json(await Student.find().sort({ rollNo: 1 }));
  } catch (error) {
    next(error);
  }
});

app.post("/api/students", async (request, response, next) => {
  try {
    response.status(201).json(await Student.create(request.body));
  } catch (error) {
    next(error);
  }
});

app.put("/api/students/:id", async (request, response, next) => {
  if (!mongoose.isValidObjectId(request.params.id)) {
    return response.status(400).json({ error: "Invalid student ID" });
  }
  const updates = {};
  for (const field of ["rollNo", "name", "age", "branch"]) {
    if (Object.hasOwn(request.body, field)) updates[field] = request.body[field];
  }
  if (Object.keys(updates).length === 0) {
    return response.status(400).json({ error: "Provide at least one student field to update" });
  }
  try {
    const student = await Student.findByIdAndUpdate(request.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!student) return response.status(404).json({ error: "Student not found" });
    response.json(student);
  } catch (error) {
    next(error);
  }
});

app.delete("/api/students/:id", async (request, response, next) => {
  if (!mongoose.isValidObjectId(request.params.id)) {
    return response.status(400).json({ error: "Invalid student ID" });
  }
  try {
    const student = await Student.findByIdAndDelete(request.params.id);
    if (!student) return response.status(404).json({ error: "Student not found" });
    response.json({ message: "Student deleted" });
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "Request body must be valid JSON" });
  }
  if (error.name === "ValidationError" || error.name === "CastError") {
    return response.status(400).json({ error: error.message });
  }
  console.error(error);
  response.status(500).json({ error: "Internal server error" });
});

try {
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
  app.listen(port, "0.0.0.0", () => console.log(`Student API running on port ${port}`));
} catch (error) {
  console.error("MongoDB connection failed:", error);
  process.exitCode = 1;
}
