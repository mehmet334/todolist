import React from "react";

export default function FilterButtons({ active, setFilter }) {
  const buttons = [
    { id: "all", text: "Tümü" },
    { id: "active", text: "Aktif" },
    { id: "completed", text: "Tamamlanan" },
  ];

  return (
    <div className="filters">
      {buttons.map((b) => (
        <button
          key={b.id}
          className={`filter-btn ${active === b.id ? "active" : ""}`}
          aria-pressed={active === b.id}
          onClick={() => setFilter(b.id)}
        >
          {b.text}
        </button>
      ))}
    </div>
  );
}
