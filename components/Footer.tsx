import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.top}>
                    <h2 className={styles.logo}>Medori</h2>
                    <div className={styles.links}>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Use</a>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} Medori Family Office. All rights reserved.</p>
                    <p>Zurich · London · Singapore</p>
                </div>
            </div>
        </footer>
    );
}
