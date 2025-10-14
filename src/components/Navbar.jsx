import React from "react";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand">Mi Tienda</Link>
        <div className="links">
          <Link to="/category/ropa">Ropa</Link>
          <Link to="/category/accesorios">Accesorios</Link>
          <Link to="/category/tecnologia">Tecnología</Link>
        </div>
        <div className="cart">
          <CartWidget count={cartCount} />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
