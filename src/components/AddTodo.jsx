import { useState } from "react";

function AddTodo({ addTodo }) {

  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Empty Validation
    if (!title.trim()) {
      setError("Task is required");
      return;
    }

    // Minimum Length Validation
    if (title.length < 3) {
      setError("Task must be at least 3 characters");
      return;
    }

    // Maximum Length Validation
    if (title.length > 30) {
      setError("Maximum 30 characters allowed");
      return;
    }

    addTodo(title);

    setTitle("");
    setError("");
  };

  return (
    <>
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your task..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
        />

        <button>Add</button>
      </form>

      {
        error && <p className="error-text">{error}</p>
      }
    </>
  );
}

export default AddTodo;