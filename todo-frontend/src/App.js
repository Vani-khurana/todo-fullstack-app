import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", status: false });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:8080/api";

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(`${API}/todos`);
    setTodos(res.data);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/todos/${editId}`, form);
    } else {
      await axios.post(`${API}/todos`, { ...form, id: 0 });
    }

    setForm({ title: "", description: "", status: false });
    setEditId(null);
    fetchTodos();
  };

  const handleEdit = (todo) => {
    setForm(todo);
    setEditId(todo.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/todos/${id}`);
    fetchTodos();
  };

  const toggleStatus = async (todo) => {
    await axios.put(`${API}/todos/${todo.id}`, {
      ...todo,
      status: !todo.status,
    });
    fetchTodos();
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>📝 Todo App</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <button style={{ width: "100%", padding: "10px", background: "black", color: "white" }}>
          {editId ? "Update Todo" : "Add Todo"}
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((t) => (
          <li
            key={t.id}
            style={{
              padding: "10px",
              marginBottom: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              background: t.status ? "#d4edda" : "#f8d7da",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <b style={{ textDecoration: t.status ? "line-through" : "none" }}>
                  {t.title}
                </b>
                <p>{t.description}</p>
              </div>
              <div>
                <button onClick={() => toggleStatus(t)}>✔️</button>
                <button onClick={() => handleEdit(t)}>✏️</button>
                <button onClick={() => handleDelete(t.id)}>🗑️</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}