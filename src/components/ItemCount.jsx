import React from "react";
import { useState } from "react";

function ItemCount({ initial = 1, stock = 10, onAdd }) {
  const [count, setCount] = useState(initial);

  const add = () => count < stock && setCount(c => c + 1);
  const subtract = () => count > 1 && setCount(c => c - 1);

  return (
    <div className="item-count">
      <div className="controls">
        <button onClick={subtract} aria-label="restar">-</button>
        <span>{count}</span>
        <button onClick={add} aria-label="sumar">+</button>
      </div>
      <button className="add-btn" onClick={() => onAdd(count)}>Agregar al carrito</button>
    </div>
  );
}

export default ItemCount;
