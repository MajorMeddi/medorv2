"use client";

import { useEffect, useRef, useState } from 'react';
import styles from './FadeIn.module.css';

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    direction?: 'up' | 'none';
}

export default function FadeIn({ children, delay = 0, direction = 'up' }: FadeInProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    const style = {
        transitionDelay: `${delay}ms`,
    };

    return (
        <div
            ref={ref}
            className={`${styles.fadeIn} ${isVisible ? styles.visible : ''} ${direction === 'up' ? styles.up : ''}`}
            style={style}
        >
            {children}
        </div>
    );
}
