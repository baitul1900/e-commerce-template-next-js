'use client';

import React from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';

const styles = {
    wrapper: "py-20 md:py-32",
    grid: "grid-cols-1 md:grid-cols-2 gap-16 items-center",
    content: {
        wrapper: "space-y-8",
        title: "text-3xl md:text-4xl font-bold text-forest dark:text-white",
        textWrapper: "space-y-6 text-forest/70 dark:text-cream/80 text-lg leading-relaxed",
        stats: {
            wrapper: "flex gap-4 pt-4",
            card: "bg-white dark:bg-white/5 p-6 rounded-2xl shadow-sm border border-forest/5 dark:border-white/5 flex-1",
            number: "text-4xl font-black text-primary mb-2",
            label: "text-sm font-bold text-forest/60 dark:text-cream/60 uppercase tracking-wider"
        }
    },
    image: {
        wrapper: "relative",
        backdrop: "absolute inset-0 bg-primary/20 rounded-3xl transform rotate-3 scale-105",
        img: "relative z-10 w-full h-[500px] object-cover rounded-3xl shadow-xl"
    }
};

export default function MissionSection() {
    return (
        <SectionWrapper className={styles.wrapper}>
            <div className={`grid ${styles.grid}`}>
                <div className={styles.content.wrapper}>
                    <h2 className={styles.content.title}>
                        Our Mission & Vision
                    </h2>
                    <div className={styles.content.textWrapper}>
                        <p>
                            At our core, we believe that shopping should be an experience, not just a transaction. Our mission is to curate a collection of products that inspire and elevate your everyday life.
                        </p>
                        <p>
                            We envision a world where quality meets sustainability. Every product in our catalog is handpicked to ensure it meets our rigorous standards for durability, design, and ethical production.
                        </p>
                    </div>
                    <div className={styles.content.stats.wrapper}>
                        <div className={styles.content.stats.card}>
                            <h3 className={styles.content.stats.number}>10k+</h3>
                            <p className={styles.content.stats.label}>Happy Customers</p>
                        </div>
                        <div className={styles.content.stats.card}>
                            <h3 className={styles.content.stats.number}>500+</h3>
                            <p className={styles.content.stats.label}>Premium Products</p>
                        </div>
                    </div>
                </div>
                <div className={styles.image.wrapper}>
                    <div className={styles.image.backdrop} />
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop"
                        alt="Our Team"
                        className={styles.image.img}
                    />
                </div>
            </div>
        </SectionWrapper>
    );
}
