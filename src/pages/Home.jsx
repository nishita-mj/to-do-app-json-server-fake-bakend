import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import AddTodo from "../components/AddTodo";
import TodoCard from "../components/TodoCard";
import EmptyState from "../components/EmptyState";

function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // GET TODOS
  const getTodos = async () => {
    try {
      const res = await API.get("/todos");
      setTodos(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ADD TODO
  const addTodo = async (title) => {
    try {
      const newTodo = {
        title,
        completed: false,
      };

      const res = await API.post("/todos", newTodo);

      setTodos([...todos, res.data]);
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE TODO
  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);

      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  // TOGGLE TODO
  const toggleTodo = async (todo) => {
    try {
      const updatedTodo = {
        ...todo,
        completed: !todo.completed,
      };

      await API.put(`/todos/${todo.id}`, updatedTodo);

      setTodos(
        todos.map((item) =>
          item.id === todo.id ? updatedTodo : item
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="top-section">
          <AddTodo addTodo={addTodo} />

          <input
            type="text"
            placeholder="Search task..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <h2 className="loading">Loading...</h2>
        ) : filteredTodos.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="todo-list">
            {filteredTodos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                toggleTodo={toggleTodo}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;