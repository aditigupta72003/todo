import { useEffect, useState, useCallback } from "react";
import { todosApi } from "../api/todosApi";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

export default function TodoList({ user }) {
  const [todos, setTodos] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    async function load() {
      try {
        setStatus("loading");
        setError(null);
        const data = await todosApi.list({ userId: user.id, page, limit });
        setTodos(data);
        setStatus("success");
      } catch (err) {
        setStatus("error");
        setError(err.message);
      }
    }
    load();
  }, [user.id, page]);

  const handleCreated = useCallback((newTodo) => {
    setTodos((prev) => [...prev, newTodo]);
  }, []);

  const handleToggle = useCallback(async (id, nextCompleted) => {
    const updated = await todosApi.toggle({ id, completed: nextCompleted });
    setTodos((prev) => prev.map(t => t.id === id ? updated : t));
  }, []);

  const handleDelete = useCallback(async (id) => {
    await todosApi.remove(id);
    setTodos((prev) => prev.filter(t => t.id !== id));
  }, []);

  return (
    <section>
      <TodoForm userId={user.id} onCreated={handleCreated} />

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span>Page {page}</span>
        <button onClick={() => setPage(p => p + 1)}>Next</button>
      </div>

      {status === "loading" && <p className="status">Loading Todos…</p>}
      {status === "error"   && <p className="error">Error: {error}</p>}
      {status === "success" && todos.length === 0 && <p>No Todos yet.</p>}

      {status === "success" && todos.length > 0 && (
        <ul className="todo-list">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
