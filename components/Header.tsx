import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    Medori
                </Link>
                <nav className={styles.nav}>
                    <Link href="#philosophy" className={styles.navLink}>Philosophy</Link>
                    <Link href="#services" className={styles.navLink}>Services</Link>
                    <Link href="#contact" className={styles.navLink}>Contact</Link>
                </nav>
            </div>
        </header>
    );
}
