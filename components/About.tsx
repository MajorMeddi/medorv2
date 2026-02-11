import styles from './About.module.css';
import FadeIn from './FadeIn';

export default function About() {
    return (
        <section id="philosophy" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <FadeIn>
                        <h2 className={styles.title}>Philosophy</h2>
                    </FadeIn>
                    <FadeIn delay={100}>
                        <span className={styles.label}>Our Core Values</span>
                    </FadeIn>
                </div>
                <div className={styles.content}>
                    <FadeIn delay={200}>
                        <p className={styles.text}>
                            Medori operates at the intersection of tradition and innovation.
                            We believe that true wealth is not just about capital preservation,
                            but about cultivating a legacy that empowers future generations.
                        </p>
                    </FadeIn>
                    <FadeIn delay={300}>
                        <p className={styles.text}>
                            Our approach is disciplined, patient, and deeply personal.
                            We partner with families to navigate the complexities of
                            modern finance while grounded in timeless principles.
                        </p>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}
