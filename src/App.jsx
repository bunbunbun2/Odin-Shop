import { ToastContainer, Bounce } from "react-toastify";
import "./App.css";
import NavBar from "./components/NavBar.jsx";
import { Outlet } from "react-router-dom";

function App() {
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
