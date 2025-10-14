import React from "react";

function CartWidget({ count }) {
  return (
    <div className="cart-widget">
      🛒 {count}
    </div>
  );
}

export default CartWidget;
