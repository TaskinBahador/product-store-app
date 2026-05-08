import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>${product.price}</p>

      <div className="card-buttons">
        <button
          onClick={() =>
            dispatch(addToCart(product))
          }
        >
          Add To Cart
        </button>

        <Link to={`/product/${product.id}`}>
          Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;