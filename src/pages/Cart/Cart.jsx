import styles from "./Cart.module.css";
import CartEntry from "../../components/cartEntry/CartEntry.jsx";
import { ShopContext } from "../../App.jsx";
import { useContext } from "react";

function Cart() {

  const { cart } = useContext(ShopContext);
  // render cart
  const cartDetails = cart.map((item, index) => {
    console.log(`Adding ${item.title}`);
    return <CartEntry cartEntryDetails={item} key={index} />;
  });

  return (
    <>
      <table className={styles.cartTable}>
        <thead>
          <tr>
            <th colSpan="2">Item Description</th>
            <th>Status</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>{cartDetails}</tbody>
      </table>
    </>
  );
}

export default Cart;
