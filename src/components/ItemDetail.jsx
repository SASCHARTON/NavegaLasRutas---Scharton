import React from "react";

function ItemDetail({ product, setCartCount }) {
  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="item-detail">
      <img src={product.img} alt={product.name} />
      <div className="detail-info">
        <h3>{product.name}</h3>
        <p className="price">${product.price}</p>
        <button className="add-btn" onClick={addToCart}>Agregar al carrito</button>
      </div>
    </div>
  );
}

export default ItemDetail;
