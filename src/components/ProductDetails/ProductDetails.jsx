import AddToCart from '../AddToCart/AddToCard';
import styles from './ProductDetails.module.css';
import { useEffect, useState } from 'react';

export default function ProductDetails({id}) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [product, setProduct] = useState({});

    const loadingComponent = () => {
        return <>
        Loading ... 
        </>
    }

    const productComponent = () => {
        return <div className={styles.container}> 
            <div className={`${styles.imageContainer}`}>
                <img src={`${product.image}`}></img>
            </div>
            <div className={`${styles.detailsContainer}`}>
                <h3>{product.title}</h3>
                <p className={`${styles.bold} ${styles.blue} `}>$ {product.price}</p>
                <p className={`${styles.description}`}>{product.description}</p>
                <AddToCart productDetails={product}/>
            </div>
        </div>
    }

    const errorComponent = () => {
        return <>Error loading product</>
    }

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(response => {
            if (response.status !== 200) {
                throw new Error('Product not found');
            }

            return response.json()
        })
        .then(data => {
            setProduct(data);
            setLoading(false);
        })
        .catch(error => {
            console.log(error);
            setError(true);
        })
    }, []);

    return error ? errorComponent() : loading ? loadingComponent() : productComponent();
}