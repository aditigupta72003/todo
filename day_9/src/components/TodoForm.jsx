import { useState } from "react";
import { todosApi } from "../api/todosApi";

export default function TodoForm({ userId, onCreated }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      setStatus("loading");
      setError(null);
      const newTodo = await todosApi.create({ userId, title: title.trim() });
      onCreated(newTodo);
      setTitle("");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h3>Add ToDo</h3>
      <input
        type="text"
        placeholder="add a todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className="form-actions">
        <button type="submit" disabled={status === "loading"}>Add</button>
        {status === "loading" && <span className="status">Saving…</span>}
      </div>
      {error && <p className="error">Error: {error}</p>}
    </form>
  );
}
