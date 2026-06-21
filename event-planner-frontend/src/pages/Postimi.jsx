import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Postimi() {
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    content: "",
    author_name: "",
  });

  // FETCH
  const fetchRows = async () => {
    const res = await fetch("http://localhost:5000/api/postimi");
    const data = await res.json();
    setRows(data);
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT (CREATE + UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/api/postimi/${editingId}`
      : "http://localhost:5000/api/postimi";

    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      setMessage(editingId ? "Postimi u perditesua ✔" : "Postimi u shtua ✔");

      setForm({ title: "", content: "", author_name: "" });
      setEditingId(null);
      fetchRows();
    } else {
      setMessage("Error ❌");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/postimi/${id}`, {
      method: "DELETE",
    });

    fetchRows();
  };

  // EDIT START
  const handleEdit = (row) => {
    setEditingId(row.id);

    setForm({
      title: row.title,
      content: row.content,
      author_name: row.author_name,
    });
  };

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ title: "", content: "", author_name: "" });
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>📝 Postimi CRUD</h1>
          <p style={styles.subtitle}>Create • Read • Update • Delete</p>
        </div>

        <Link to="/dashboard" style={styles.backBtn}>
          ← Dashboard
        </Link>
      </div>

      {/* FORM */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>
          {editingId ? "Edito Postimin ✏️" : "Shto Postim ➕"}
        </h3>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="content"
            placeholder="Content"
            value={form.content}
            onChange={handleChange}
            style={{ ...styles.input, height: 120 }}
          />

          <input
            name="author_name"
            placeholder="Author Name"
            value={form.author_name}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" style={styles.primaryBtn}>
              {editingId ? "Perditeso" : "+ Shto"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                style={styles.cancelBtn}
              >
                Anulo
              </button>
            )}
          </div>
        </form>

        {message && <p style={styles.message}>{message}</p>}
      </div>

      {/* POSTS */}
      <div style={styles.grid}>
        {rows.map((r) => (
          <div key={r.id} style={styles.cardPost}>
            <h3>{r.title}</h3>
            <p>{r.content}</p>

            <small style={{ color: "#6b7280" }}>
              ✍ {r.author_name}
            </small>

            <div style={styles.actions}>
              <button
                onClick={() => handleEdit(r)}
                style={styles.editBtn}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(r.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Postimi;

/* 🎨 LIGHT MODERN UI */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fb",
    padding: 30,
    fontFamily: "Arial",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    margin: 0,
  },

  subtitle: {
    color: "#6b7280",
  },

  backBtn: {
    background: "#fff",
    padding: "10px 14px",
    borderRadius: 10,
    textDecoration: "none",
    border: "1px solid #e5e7eb",
  },

  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },

  cardTitle: {
    marginBottom: 10,
  },

  form: {
    display: "grid",
    gap: 10,
  },

  input: {
    padding: 12,
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    outline: "none",
  },

  primaryBtn: {
    padding: 12,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    flex: 1,
  },

  cancelBtn: {
    padding: 12,
    background: "#e5e7eb",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },

  message: {
    marginTop: 10,
    color: "#16a34a",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 16,
  },

  cardPost: {
    background: "#fff",
    padding: 16,
    borderRadius: 14,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },

  actions: {
    display: "flex",
    gap: 10,
    marginTop: 10,
  },

  editBtn: {
    flex: 1,
    padding: 8,
    border: "none",
    borderRadius: 8,
    background: "#f59e0b",
    color: "#fff",
    cursor: "pointer",
  },

  deleteBtn: {
    flex: 1,
    padding: 8,
    border: "none",
    borderRadius: 8,
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },
};