import React from "react";
import { createRoot } from "react-dom/client";
import StudentApp from "./student-app.jsx";
import "./style.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <StudentApp />
  </React.StrictMode>,
);
