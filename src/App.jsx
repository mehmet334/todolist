import React, { useState, useEffect } from "react";
import "./styles/App.css";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import { saveToLocal, getFromLocal } from "./utils";

export default function App() {
  const [todos, setTodos] = useState(getFromLocal("todos", []));
  const [filter, setFilter] = useState(getFromLocal("filter", "all"));

  useEffect(() => saveToLocal("todos", todos), [todos]);
  useEffect(() => saveToLocal("filter", filter), [filter]);

  const addTodo = (text) => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const toggleTodo = (id) =>
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));
  const clearCompleted = () => setTodos(todos.filter((t) => !t.completed));

  const filteredTodos = todos.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.completed : t.completed
  );

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="app-container">
      <h1 className="app-title">Yapılacaklar</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />

      <div className="footer">
        <span className="counter">{remaining} görev kaldı</span>
        <FilterButtons active={filter} setFilter={setFilter} />
        <button className="clear-btn" onClick={clearCompleted}>
          Tamamlananları Temizle
        </button>
      </div>
    </div>
  );
}
