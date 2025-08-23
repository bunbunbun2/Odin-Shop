import App from '../App.jsx';
import ErrorPage from "../pages/ErrorPage";
import HomePage from "../pages/Home/HomePage.jsx";
import Shop from "../pages/Shop/Shop.jsx";
import Cart from '../pages/Cart/Cart.jsx';

import cartAPI from '../services/cartServiceInstance.js';
import ProductPage from '../pages/ProductPage/ProductPage.jsx';

const routes = [
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "home", element: <HomePage /> },
            { path: 'shop', element: <Shop /> },
            { path: 'cart', element: <Cart cartEntryDetails={cartAPI}/> },
            { path: 'product/:id', element: <ProductPage /> }
        ]
    },
];

export default routes;