import React, { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const API_URL = "http://localhost:8080/api/todos";

  const fetchTodos = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTodos(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!newTitle.trim()) {
      alert("Title is mandatory!");
      return;
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTitle,
        description: newDescription,
        completed: false
      })
    });

    const createdTodo = await response.json();
    setTodos([...todos, createdTodo]);
    setNewTitle("");
    setNewDescription("");
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = async (todo) => {
    const response = await fetch(`${API_URL}/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: todo.title,
        description: todo.description,
        completed: !todo.completed
      })
    });

    const updatedTodo = await response.json();
    setTodos(todos.map(t => t.id === todo.id ? updatedTodo : t));
  };

  const updateTodo = async (todo) => {
    const response = await fetch(`${API_URL}/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        description: editDescription,
        completed: todo.completed
      })
    });

    const updatedTodo = await response.json();
    setTodos(todos.map(t => t.id === todo.id ? updatedTodo : t));

    setEditingId(null);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📝 Todo Manager</h1>

      {/* Add Section */}
      <div style={styles.formCard}>
        <input
          style={styles.input}
          placeholder="Enter title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Enter description"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
        <button style={styles.addButton} onClick={addTodo}>
          Add Todo
        </button>
      </div>

      {/* Todo List */}
      {todos.map((todo) => (
        <div key={todo.id} style={styles.card}>
          <div style={styles.topRow}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo)}
            />

            <span style={{
              ...styles.status,
              backgroundColor: todo.completed ? "#28a745" : "#ff9800"
            }}>
              {todo.completed ? "Completed" : "Pending"}
            </span>
          </div>

          {editingId === todo.id ? (
            <>
              <input
                style={styles.input}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <input
                style={styles.input}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />
              <button style={styles.saveButton} onClick={() => updateTodo(todo)}>
                Save
              </button>
            </>
          ) : (
            <>
              <h3 style={{
                textDecoration: todo.completed ? "line-through" : "none"
              }}>
                {todo.title}
              </h3>
              <p>{todo.description}</p>
              <small>Created: {formatDate(todo.createdAt)}</small>

              <div style={styles.buttonRow}>
                <button
                  style={styles.editButton}
                  onClick={() => {
                    setEditingId(todo.id);
                    setEditTitle(todo.title);
                    setEditDescription(todo.description);
                  }}
                >
                  Edit
                </button>
                <button
                  style={styles.deleteButton}
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif"
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px"
  },
  formCard: {
    background: "#f5f5f5",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px"
  },
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  addButton: {
    padding: "8px 15px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  saveButton: {
    padding: "8px 15px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px"
  },
  editButton: {
    padding: "6px 12px",
    background: "#ffc107",
    border: "none",
    borderRadius: "5px",
    marginRight: "10px"
  },
  deleteButton: {
    padding: "6px 12px",
    background: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "5px"
  },
  buttonRow: {
    marginTop: "10px"
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  status: {
    padding: "4px 10px",
    color: "white",
    borderRadius: "20px",
    fontSize: "12px"
  }
};

export default App;
