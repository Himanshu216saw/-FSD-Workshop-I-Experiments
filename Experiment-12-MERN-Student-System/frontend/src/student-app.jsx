import { useCallback, useEffect, useState } from "react";
import { createStudent, deleteStudent, listStudents, updateStudent } from "./students.js";

const emptyForm = { rollNo: "", name: "", age: "", branch: "" };

export default function StudentApp() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const refreshStudents = useCallback(async () => {
    setError("");
    try {
      setStudents(await listStudents());
    } catch (requestError) {
      setError(requestError.message);
    }
  }, []);

  useEffect(() => {
    refreshStudents();
  }, [refreshStudents]);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    const student = { ...form, age: Number(form.age) };
    try {
      if (editingId) {
        await updateStudent(editingId, student);
        setMessage("Student updated.");
      } else {
        await createStudent(student);
        setMessage("Student added.");
      }
      setForm(emptyForm);
      setEditingId(null);
      await refreshStudents();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  function beginEdit(student) {
    setEditingId(student._id);
    setForm({
      rollNo: student.rollNo,
      name: student.name,
      age: String(student.age),
      branch: student.branch,
    });
    setMessage("");
  }

  async function handleDelete(id) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await deleteStudent(id);
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      setMessage("Student deleted.");
      await refreshStudents();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
  }

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">FSD Workshop-I · Experiment 12</p>
        <h1>Student Management System</h1>
        <p className="subtitle">Create, view, update, and remove student records.</p>
      </header>

      <section className="panel" aria-labelledby="form-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Student records</p>
            <h2 id="form-title">{editingId ? "Update student" : "Add a student"}</h2>
          </div>
        </div>
        <form className="student-form" onSubmit={handleSubmit}>
          <label>
            Roll number
            <input name="rollNo" value={form.rollNo} onChange={handleChange} required maxLength="30" />
          </label>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required maxLength="80" />
          </label>
          <label>
            Age
            <input name="age" type="number" min="0" step="1" value={form.age} onChange={handleChange} required />
          </label>
          <label>
            Branch
            <input name="branch" value={form.branch} onChange={handleChange} required maxLength="40" />
          </label>
          <div className="form-actions">
            <button className="primary-button" disabled={busy} type="submit">
              {busy ? "Saving..." : editingId ? "Save changes" : "Add student"}
            </button>
            {editingId && <button className="secondary-button" disabled={busy} onClick={cancelEdit} type="button">Cancel</button>}
          </div>
        </form>
        {error && <p className="notice error" role="alert">{error}</p>}
        {message && <p className="notice success" role="status">{message}</p>}
      </section>

      <section className="panel" aria-labelledby="students-title">
        <div className="section-heading list-heading">
          <div>
            <p className="eyebrow">Directory</p>
            <h2 id="students-title">Students</h2>
          </div>
          <span className="count-pill">{students.length} {students.length === 1 ? "record" : "records"}</span>
        </div>
        {students.length === 0 ? (
          <p className="empty-state">No students yet. Add the first record above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Roll number</th><th>Name</th><th>Age</th><th>Branch</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td data-label="Roll number">{student.rollNo}</td>
                    <td data-label="Name">{student.name}</td>
                    <td data-label="Age">{student.age}</td>
                    <td data-label="Branch">{student.branch}</td>
                    <td className="row-actions" data-label="Actions">
                      <button className="text-button" disabled={busy} onClick={() => beginEdit(student)} type="button">Edit</button>
                      <button className="text-button delete-button" disabled={busy} onClick={() => handleDelete(student._id)} type="button">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
