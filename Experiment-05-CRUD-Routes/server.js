import { createServer } from "node:http";

const port = Number(process.env.PORT) || 3000;
let nextId = 2;
const students = [{ id: 1, name: "Aarav", age: 20 }];
const maxBodyBytes = 1_000_000;

function sendJson(response, status, value) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    let settled = false;
    request.on("data", (chunk) => {
      if (settled) return;
      if (Buffer.byteLength(body) + chunk.length > maxBodyBytes) {
        settled = true;
        reject(Object.assign(new Error("Request body is too large"), { status: 413 }));
        return;
      }
      body += chunk;
    });
    request.on("end", () => {
      if (settled) return;
      settled = true;
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(Object.assign(new Error("Request body must be valid JSON"), { status: 400 }));
      }
    });
    request.on("error", (error) => {
      if (!settled) reject(error);
    });
  });
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);
  const collectionRoute = url.pathname === "/students";
  const studentMatch = url.pathname.match(/^\/students\/(\d+)$/);

  try {
    if (request.method === "GET" && collectionRoute) {
      return sendJson(response, 200, students);
    }

    if (request.method === "POST" && collectionRoute) {
      const body = await readJson(request);
      if (typeof body.name !== "string" || !body.name.trim() || !Number.isInteger(body.age) || body.age < 0) {
        return sendJson(response, 400, { error: "name must be a non-empty string and age a non-negative integer" });
      }
      const student = { id: nextId++, name: body.name.trim(), age: body.age };
      students.push(student);
      return sendJson(response, 201, student);
    }

    if (studentMatch && (request.method === "PUT" || request.method === "DELETE")) {
      const index = students.findIndex((student) => student.id === Number(studentMatch[1]));
      if (index === -1) return sendJson(response, 404, { error: "Student not found" });

      if (request.method === "DELETE") {
        students.splice(index, 1);
        return sendJson(response, 200, { message: "Student deleted" });
      }

      const body = await readJson(request);
      if (
        (body.name !== undefined && (typeof body.name !== "string" || !body.name.trim())) ||
        (body.age !== undefined && (!Number.isInteger(body.age) || body.age < 0)) ||
        (body.name === undefined && body.age === undefined)
      ) {
        return sendJson(response, 400, { error: "Provide a non-empty name and/or a non-negative integer age" });
      }
      students[index] = {
        ...students[index],
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.age !== undefined ? { age: body.age } : {}),
      };
      return sendJson(response, 200, students[index]);
    }

    return sendJson(response, 404, { error: "Route not found" });
  } catch (error) {
    if (response.writableEnded) return;
    sendJson(response, error.status ?? 400, { error: error.message });
  }
});

server.listen(port, () => console.log(`Student routes running at http://localhost:${port}`));
