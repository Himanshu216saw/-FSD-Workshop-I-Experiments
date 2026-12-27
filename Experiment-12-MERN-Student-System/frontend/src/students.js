const configuredBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const normalizedBase = configuredBase.startsWith("http")
  ? configuredBase.replace(/\/+$/, "")
  : `https://${configuredBase.replace(/\/+$/, "")}`;
const studentsUrl = `${normalizedBase}/api/students`;

async function request(url, options) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || `Request failed (${response.status})`);
  return result;
}

export function listStudents() {
  return request(studentsUrl);
}

export function createStudent(student) {
  return request(studentsUrl, { method: "POST", body: JSON.stringify(student) });
}

export function updateStudent(id, updates) {
  return request(`${studentsUrl}/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });
}

export function deleteStudent(id) {
  return request(`${studentsUrl}/${encodeURIComponent(id)}`, { method: "DELETE" });
}
