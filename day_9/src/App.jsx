import { useEffect, useState } from "react";
import LoginForm from "./components/LoginForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("sessionUser");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  function handleLogout() {
    localStorage.removeItem("sessionUser");
    setUser(null);
  }

  if (!user) {
    return (
      <div className="container">
        <h1>Session1</h1>
        <LoginForm setUser={setUser} />
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>ToDo List</h1>
        <div className="user-info">
          <span>Hi, <b>{user.username}</b></span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <TodoList user={user} />
    </div>
  );
}
