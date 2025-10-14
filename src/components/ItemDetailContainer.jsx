import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "./ItemDetail";
import products from "../data/products";

function ItemDetailContainer({ setCartCount }) {
  const [product, setProduct] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const getProduct = new Promise((resolve) => {
      setTimeout(() => {
        resolve(products.find(p => p.id === itemId));
      }, 200);
    });

    getProduct.then((res) => setProduct(res));
  }, [itemId]);

  return (
    <div className="item-detail-container">
      {product ? <ItemDetail product={product} setCartCount={setCartCount} /> : <p>Cargando...</p>}
    </div>
  );
}

export default ItemDetailContainer;
