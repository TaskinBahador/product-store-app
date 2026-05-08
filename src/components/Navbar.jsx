import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import "./Navbar.css";

function Navbar() {
  const cartItems = useSelector(
    (state) => state.cart?.cartItems || []
  );

  return (
    <nav className="navbar">
      <h2>Product Store</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart">
          Cart ({cartItems.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;