import { useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTasks([...tasks, { id: Date.now(), title, completed: false }]);
    setText("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="wrap">
      <h1>Task manager</h1>

      <div className="counts">
        <div className="count"><b>{tasks.length}</b><span>Total tasks</span></div>
        <div className="count"><b>{completedCount}</b><span>Completed</span></div>
      </div>

      <form className="add" onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New task"
        />
        <button className="btn" type="submit">Add task</button>
      </form>

      <ul>
        {tasks.length === 0 && (
          <li className="empty">No tasks yet. Add your first one above.</li>
        )}
        {tasks.map((t) => (
          <li key={t.id} className={"item" + (t.completed ? " done" : "")}>
            <input
              type="checkbox"
              id={"t" + t.id}
              checked={t.completed}
              onChange={() => toggleTask(t.id)}
            />
            <label htmlFor={"t" + t.id}>{t.title}</label>
            <button
              className="del"
              onClick={() => deleteTask(t.id)}
              aria-label={"Delete " + t.title}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
