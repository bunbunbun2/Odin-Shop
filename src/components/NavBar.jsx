import { Link } from "react-router-dom";
import styles from './NavBar.module.css';

function NavBar() {
    return (
        <nav className={styles.navContainer}>
            <ul>
                <li>
                    <Link to='/home'>Home</Link>
                </li>
                <li>
                    <Link to='/shop'>Shop</Link>
                </li>
                <li> 
                    <Link to='/cart'>Cart</Link>
                </li>
            </ul>
        </nav>
    );
}

export default NavBar;