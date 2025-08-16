function cartService() {
    const cart = [];

    const addToCart = (product) => {
        const existingProduct = cart.find(item => item.id === product.id);
        console.log(`${product.title} added to cart`);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
    }

    const removeFromCart = (product) => {
        const index = cart.findIndex(item => item.id === product.id);
        if (index !== -1) {
            cart.splice(index, 1); // removes 1 element at that index
        }
    }

    const getCart = () => { 
        return cart;
    }

    const editQuantity = (product, quantity) => {
        const index = cart.findIndex(item => item.id === product.id);

        console.log(`${product.title} changed quantity to ${product.quantity}`);

        if(index === -1) {
            throw new Error('Product not in cart');
        }

        cart[index].quantity = quantity;
    }

    return {
        addToCart,
        removeFromCart,
        getCart,
        editQuantity
    }
}

export default cartService;