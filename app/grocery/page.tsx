"use client";

import { useState } from "react";

export default function Grocery() {
  const [items, setItems] = useState([
    { name: "Tomatoes", bought: false },
    { name: "Onions", bought: false },
    { name: "Milk", bought: false },
  ]);

  const toggle = (index: number) => {
    const updated = [...items];
    updated[index].bought = !updated[index].bought;
    setItems(updated);
  };

  return (
    <div>
      <h2>Grocery List</h2>

      <ul>
        {items.map((item, i) => (
          <li key={i}>
            <input
              type="checkbox"
              checked={item.bought}
              onChange={() => toggle(i)}
            />{" "}
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
