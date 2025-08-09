import './App.css';
import NavBar from './components/NavBar.jsx';
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <div>
      <NavBar />
      <div>The Main Page</div>
      <Outlet />
    </div>
  );
}

export default App;
