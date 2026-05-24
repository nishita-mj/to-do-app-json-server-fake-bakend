function TodoCard({ todo, deleteTodo, toggleTodo }) {
  return (
    <div className="todo-card">
      <div>
        <h3 className={todo.completed ? "completed" : ""}>
          {todo.title}
        </h3>
      </div>

      <div className="btn-group">
        <button
          className="complete-btn"
          onClick={() => toggleTodo(todo)}
        >
          {todo.completed ? "Undo" : "Done"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoCard;