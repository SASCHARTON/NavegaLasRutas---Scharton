import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "./ItemList";
import products from "../data/products";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const getData = new Promise((resolve) => {
      setTimeout(() => {
        resolve(categoryId ? products.filter(p => p.category === categoryId) : products);
      }, 200); // más rápido para no quedar "Cargando..." demasiado
    });

    getData.then((res) => setItems(res));
  }, [categoryId]);

  return (
    <section className="item-list-container">
      <h2>{categoryId ? `Categoría: ${categoryId}` : "Todos los productos"}</h2>
      <ItemList items={items} />
    </section>
  );
}

export default ItemListContainer;
