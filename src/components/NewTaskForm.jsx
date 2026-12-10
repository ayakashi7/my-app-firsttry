import { useState } from "react";

export default function NewTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const handleKeyDown = (e) => {
    // enter click
    if (e.key === "Enter" && title.trim()) {
      onAddTask(title.trim());
      setTitle("");
    }
  };
  return (
    <header className="header">
      <h1>TODOS</h1>
      <input
        className="new-todo"
        placeholder="What needs to be done?"
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </header>
  );
}
