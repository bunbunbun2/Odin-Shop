import styles from './CartEntry.module.css';
import { useState } from 'react';
import cartAPI from '../../services/cartServiceInstance.js';

function CartEntry({ cartEntryDetails }) {
    const [quantity, setQuantity] = useState(cartEntryDetails.quantity);

    const handleInputChange = (e) => {
        const newQuantity = e.target.value
        setQuantity(newQuantity);

        console.log(`Updating ${cartEntryDetails.id}`);

        cartAPI.editQuantity(cartEntryDetails, quantity);
    }

    return (
        <tr>
            <td>
                <img src={cartEntryDetails.image}></img>
            </td>
            <td>
                {cartEntryDetails.title + cartEntryDetails.id}
            </td>
            <td>$ {cartEntryDetails.price}</td>
            <td>
                <input value={quantity} onChange={handleInputChange} type='number'></input>
            </td>
            <td>$ {cartEntryDetails.price * cartEntryDetails.quantity}</td>
            <td>x</td>
        </tr>
    );
}

export default CartEntry;