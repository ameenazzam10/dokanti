import React from "react";
import "./Sidebar.css";

export default function Sidebar({ selectedCategory, setSelectedCategory }) {
  const categories = [
    "بقالة",
    "ملابس",
    "أجهزة",
    "قطع سيارات",
  ];

  return (
    <div className="sidebar">
      <h2 className="title">التصنيفات</h2>

      <ul>
        {categories.map((cat, i) => (
          <li
            key={i}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </li>
        ))}
      </ul>
    </div>
  );
}
