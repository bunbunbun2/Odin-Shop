import { useState } from "react";
import styles from "./AddToCard.module.css";

function AddToCart({ quantity, cart }) {
    const [displayInput, setDisplayInput] = useState(false);

    const onAddToCartButtonClicked = (e) => {
        e.preventDefault();
        setDisplayInput(true);

        if(quantity.data === 1) {
            quantity.setQuantity(1);
        }

        cart.addToCartHandler();
    }

    const onInputValueChange = (e) => {
        const val = e.target.value;
        quantity.setQuantity(val);
    }

    const onOkButtonClicked = () => {
        cart.editQuantityHandler();
        setDisplayInput(false);
    }

    const component = displayInput ? 
    <div className={styles.inputDisplayContainer}>
        <input placeholder='amount' type='number' value={quantity.data} onChange={onInputValueChange}></input>
        <button className={styles.smallButton} onClick={onOkButtonClicked}>Ok</button>
    </div> : 
    <button className={styles.largeButton} onClick={onAddToCartButtonClicked}>Add to Cart</button>

    return component;
}

export default AddToCart;