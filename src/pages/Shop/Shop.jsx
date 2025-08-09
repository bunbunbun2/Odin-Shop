import { useEffect, useState } from "react";
import styles from './Shop.module.css';
import ProductCard from "../../components/ProductCard/ProductCard";

function Shop() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState('loading');

    const productsList = products && products.map(product => {
        return <ProductCard productDetails={product}/>
    });

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
        .then(response => {
            if(response.status !== 200) {
                throw new Error('Error fetching products');
            }

            return response.json();
        })
        .then(data => {
            setProducts(data);
        })
        .catch(error => {
            console.log(`Error loading store api: ${error}`)
            setLoading('error')
        })
        .finally (() => {
            setLoading('done');
        });
    }, []); 

    if(loading === 'loading') {
        return <>Loading ...</>
    } else if (loading === 'error') {
        return <>Error loading messages</>
    }

    return (
        <>
            <div className={styles.productCardsContainer}>
                {productsList}
            </div>
        </>
    );
}

export default Shop;