import { useState } from "react";
import styles from "./AddToCard.module.css";
import cartAPI from "../../services/cartServiceInstance.js";

function AddToCart({ productDetails }) {
  const [displayInput, setDisplayInput] = useState(false);
  const [quantity, setQuantity] = useState(0);

  const onAddToCartButtonClicked = (e) => {
    e.preventDefault();
    setDisplayInput(true);
  };

  const onInputValueChange = (e) => {
    const val = e.target.value;
    setQuantity(val);
  };

  const onOkButtonClicked = () => {
    for (let i = 0; i < quantity; i++) {
      cartAPI.addToCart(productDetails);
    }
    setDisplayInput(false);
  };

  const component = displayInput ? (
    <div className={styles.inputDisplayContainer}>
      <input
        placeholder="amount"
        type="number"
        value={quantity}
        onChange={onInputValueChange}
      ></input>
      <button className={styles.smallButton} onClick={onOkButtonClicked}>
        Ok
      </button>
    </div>
  ) : (
    <button className={styles.largeButton} onClick={onAddToCartButtonClicked}>
      Add to Cart
    </button>
  );

  return component;
}

export default AddToCart;
