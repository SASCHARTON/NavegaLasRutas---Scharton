import React from "react";
import Item from "./Item";

function ItemList({ items }) {
  if (!items.length) return <p className="loading">Cargando productos...</p>;
  return (
    <div className="item-list">
      {items.map((prod) => (
        <Item key={prod.id} product={prod} />
      ))}
    </div>
  );
}

export default ItemList;
