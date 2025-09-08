import styles from "./Shop.module.css";
import ProductCard from "../../components/ProductCard/ProductCard";
import useProducts from "../../hooks/useProducts.jsx";

function Shop() {
  const { products, loading } = useProducts();

  const productsList =
    products &&
    products.map((product) => {
      return <ProductCard productDetails={product} />;
    });

  if (loading === "loading") {
    return <>Loading ...</>;
  } else if (loading === "error") {
    return <>Error loading messages</>;
  }

  return (
    <>
      <div className={styles.productCardsContainer}>{productsList}</div>
    </>
  );
}

export default Shop;
