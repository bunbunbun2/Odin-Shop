import styles from './Cart.module.css';
import cartAPI from '../../services/cartServiceInstance.js';
import CartEntry from '../../components/cartEntry/CartEntry.jsx';

function Cart() {

    // render cart
    const cartDetails = cartAPI.getCart().map((item) => {
        console.log(`Adding ${item.title}`);
        return <CartEntry cartEntryDetails={item} key={item.id}/>
    })
    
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
                <tbody>
                    {cartDetails}
                </tbody>
            </table>
        </>
    );
}

export default Cart;