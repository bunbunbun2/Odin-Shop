import styles from './HomePage.module.css';

function HomePage () {
    return (
        <>
            <h1>Home</h1>
            <div className={`${styles.section}`}></div>
            <div className={`${styles.section}`}></div>
            <div className={`${styles.section}`}></div>
        </>
    );
}

export default HomePage;