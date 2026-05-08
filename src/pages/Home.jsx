import { useQuery } from "@tanstack/react-query";

import ProductCard from "../components/ProductCard";

function Home() {
  const { data, isLoading, isError } =
    useQuery({
      queryKey: ["products"],

      queryFn: async () => {
        const res = await fetch(
          "https://fakestoreapi.com/products"
        );

        return res.json();
      },
    });

  if (isLoading) return <h2>Loading...</h2>;

  if (isError) return <h2>Error ❌</h2>;

  return (
    <div className="products">
      {data?.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

export default Home;