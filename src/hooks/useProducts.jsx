import { useEffect, useState } from "react";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("loading");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (response.status !== 200) {
          throw new Error("Error fetching products");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log(`Error loading store api: ${error}`);
        setLoading("error");
      })
      .finally(() => {
        setLoading("done");
      });
  }, []);

  return { products, loading };
}
