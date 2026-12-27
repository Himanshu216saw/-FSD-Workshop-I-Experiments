import express from "express";
import mongoose from "mongoose";

const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) throw new Error("MONGODB_URI must be set");

const app = express();
app.use(express.json());
app.get("/", (_request, response) => response.type("text").send("Student API is running"));
app.get("/health", (_request, response) => {
  response.status(mongoose.connection.readyState === 1 ? 200 : 503).json({
    status: mongoose.connection.readyState === 1 ? "ok" : "unavailable",
  });
});

try {
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
  app.listen(port, "0.0.0.0", () => console.log(`API running on port ${port}`));
} catch (error) {
  console.error("MongoDB connection failed:", error);
  process.exitCode = 1;
}
