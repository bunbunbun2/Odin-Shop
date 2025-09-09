import styles from "./Shop.module.css";
import ProductCard from "../../components/ProductCard/ProductCard";
import { ShopContext } from "../../App.jsx";
import { useContext } from "react";

function Shop() {
  const { products, loading } = useContext(ShopContext);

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
