import styles from './ProductDetails.module.css';
import { useEffect, useState } from 'react';

export default function ProductDetails( {productId} ) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [product, setProduct] = useState({});

    const loadingComponent = () => {
        return <>
        Loading ... 
        </>
    }

    const productComponent = () => {
        <>Product Comp</>
    }

    const errorComponent = () => {
        return <>Error loading product</>
    }

    useEffect(() => {
        fetch(`https://fakestoreapi.com/product/${productId}`)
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

    return error ? {errorComponent} : loading ? {loadingComponent} : {productComponent};
}