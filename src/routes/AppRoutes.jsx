import App from '../App.jsx';
import ErrorPage from "../pages/ErrorPage";
import HomePage from "../pages/Home/HomePage.jsx";
import Shop from "../pages/Shop/Shop.jsx";

const routes = [
    {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "home", element: <HomePage /> },
            { path: 'shop', element: <Shop /> }
        ]
    },
];

export default routes;