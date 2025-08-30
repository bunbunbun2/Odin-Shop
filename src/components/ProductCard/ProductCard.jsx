import styles from './ProductCard.module.css';
import AddToCart from '../AddToCart/AddToCard.jsx';
import cartAPI from '../../services/cartServiceInstance.js';
import ToastNotify from '../ToastNotification/ToastSuccess.jsx';
import useToast from '../../hooks/useToast.jsx';
import { Link } from 'react-router-dom';

function ProductCard({ productDetails }) {
    const {showToast} = useToast();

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
                <a id={styles.heading}><Link to={`../product/${productDetails.id}`} >{productDetails && productDetails.title}</Link> </a>
                <p className={styles.price}>$ {productDetails && productDetails.price}</p>
            </div>
            <button onClick={addToCartHandler}>Add to cart</button>
        </div>
    );
}

export default ProductCard;