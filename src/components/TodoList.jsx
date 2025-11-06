import React from "react";

export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0)
    return <p className="empty-state">Henüz görev yok 🎈</p>;

  return (
    <ul className="todo-list" role="list">
      {todos.map((todo) => (
        <li key={todo.id} className={`todo-item ${todo.completed ? "done" : ""}`}>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span>{todo.text}</span>
          </label>
          <button
            className="delete-btn"
            aria-label="Sil"
            onClick={() => onDelete(todo.id)}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
