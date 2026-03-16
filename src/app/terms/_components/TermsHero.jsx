'use client';

import React from 'react';

const styles = {
    container: "relative h-[40vh] flex items-center justify-center overflow-hidden",
    background: {
        wrapper: "absolute inset-0 z-0",
        image: "w-full h-full object-cover opacity-60 dark:opacity-40",
        overlay: "absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark via-transparent to-transparent"
    },
    content: {
        wrapper: "relative z-10 text-center px-6 max-w-4xl mx-auto",
        badge: "inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider mb-6 backdrop-blur-sm border border-primary/20",
        title: "text-4xl md:text-6xl font-bold text-forest dark:text-white mb-6 leading-tight",
        description: "text-lg md:text-xl text-forest/70 dark:text-cream/80 max-w-2xl mx-auto leading-relaxed"
    }
};

export default function TermsHero() {
    return (
        <div className={styles.container}>
            <div className={styles.background.wrapper}>
                <img
                    src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop"
                    alt="Terms of Service Hero"
                    className={styles.background.image}
                />
                <div className={styles.background.overlay} />
            </div>
            <div className={styles.content.wrapper}>
                <span className={styles.content.badge}>
                    Legal & Compliance
                </span>
                <h1 className={styles.content.title}>
                    Terms of <span className="text-primary">Service</span>
                </h1>
                <p className={styles.content.description}>
                    Please read these terms and conditions carefully before using our services.
                </p>
            </div>
        </div>
    );
}
