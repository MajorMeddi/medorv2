import styles from './Services.module.css';
import FadeIn from './FadeIn';

const services = [
    {
        title: "Investments",
        description: "Multi-asset class strategies tailored for long-term compound growth."
    },
    {
        title: "Philanthropy",
        description: "Strategic giving to maximize impact and align with family values."
    },
    {
        title: "Advisory",
        description: "Holistic guidance on estate planning, tax efficiency, and governance."
    }
];

export default function Services() {
    return (
        <section id="services" className={styles.section}>
            <div className={styles.container}>
                <FadeIn>
                    <h2 className={styles.header}>Services</h2>
                </FadeIn>
                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <FadeIn key={index} delay={index * 100}>
                            <div className={styles.card}>
                                <h3 className={styles.title}>{service.title}</h3>
                                <p className={styles.description}>{service.description}</p>
                                <div className={styles.line}></div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
