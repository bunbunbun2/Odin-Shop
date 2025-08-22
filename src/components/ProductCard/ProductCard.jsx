import { useState } from 'react';
import styles from './ProductCard.module.css';
import AddToCart from '../AddToCart/AddToCard.jsx';
import cartAPI from '../../services/cartServiceInstance.js';
import ToastNotify from '../ToastNotification/ToastSuccess.jsx';
import useToast from '../../hooks/useToast.jsx';

function ProductCard({ productDetails }) {
    const {showToast} = useToast();
    const [quantity, setQuantity] = useState(0);

    const notify = () => {
        showToast(`${productDetails.title} added to cart`, "success");
    }

    const addToCartHandler = () => {
        console.log(productDetails.id + ' ' + productDetails.title);
        cartAPI.addToCart(productDetails);
        notify();
    }

    return(
        <div className={styles.card}>
            <div className={styles.imgContainer}>
                <img src={productDetails.image}></img>
            </div>
            <div className={styles.details}>
                <h3 id={styles.title}>{productDetails && productDetails.title}</h3>
                <p className={styles.price}>$ {productDetails && productDetails.price}</p>
            </div>
            <div className={styles.addToCartContainer}>
                <button onClick={addToCartHandler}>Add to cart</button>
            </div>
        </div>
    );
}

export default ProductCard;