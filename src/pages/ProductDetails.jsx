import { useParams } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";

import { useDispatch } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { data, isLoading, isError } =
    useQuery({
      queryKey: ["product", id],

      queryFn: async () => {
        const res = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        return res.json();
      },
    });

  if (isLoading) return <h2>Loading...</h2>;

  if (isError) return <h2>Error ❌</h2>;

  return (
    <div className="details-page">
      <img
        src={data.image}
        alt={data.title}
      />

      <div className="details-info">
        <h1>{data.title}</h1>

        <p className="price">
          ${data.price}
        </p>

        <p>{data.description}</p>

        <button
          onClick={() =>
            dispatch(addToCart(data))
          }
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;