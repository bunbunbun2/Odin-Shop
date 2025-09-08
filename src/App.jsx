import { ToastContainer, Bounce } from "react-toastify";
import "./App.css";
import NavBar from "./components/NavBar.jsx";
import { Outlet } from "react-router-dom";
import { createContext, useState } from "react";

export const ShopContext = createContext({
  products: [],
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
});

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => product.id === item.id);

    if (existingProduct) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart((prevCart) => [...prevCart, { product, quantity: 1 }]);
    }
  };

  return (
    <div>
      <NavBar />
      <div>The Main Page</div>
      <Outlet />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </div>
  );
}

export default App;
