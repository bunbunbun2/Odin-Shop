import { useState } from 'react';
import styles from './ProductCard.module.css';
import AddToCart from '../AddToCart/AddToCard.jsx';
import cartAPI from '../../services/cartServiceInstance.js';

function ProductCard({ productDetails }) {
    const [quantity, setQuantity] = useState(0);

    const addToCartHandler = () => {
        cartAPI.addToCart(productDetails.id);
    }

    const editQuantityHandler = () => {
        if(quantity === 0) {
            cartAPI.removeFromCart(productDetails.id);
        } else {
            cartAPI.editQuantity(productDetails.id, quantity);
        }
    }

    return(
        <div className={styles.card}>
            <div className={styles.imgContainer}>
                <img src={productDetails.image}></img>
            </div>
            <div className={styles.details}>
                <h3 id={styles.title}>{productDetails && productDetails.name}</h3>
                <p className={styles.price}>$ {productDetails && productDetails.price}</p>
            </div>
            <div className={styles.addToCartContainer}>
                <AddToCart quantity={{data: quantity, setQuantity: setQuantity}}
                cart={
                    {
                        addToCartHandler: addToCartHandler,
                        editQuantityHandler: editQuantityHandler,
                    }
                }/>
            </div>
        </div>
    );
}

export default ProductCard;