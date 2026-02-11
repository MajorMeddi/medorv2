import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    <span className={styles.reveal}>Medori</span>
                </h1>
                <p className={styles.subtitle}>
                    <span className={styles.revealDelay}>Preserving Legacy. Cultivating Future.</span>
                </p>
            </div>
            <div className={styles.scrollIndicator}>
                <span>Scroll</span>
                <div className={styles.line}></div>
            </div>
        </section>
    );
}
