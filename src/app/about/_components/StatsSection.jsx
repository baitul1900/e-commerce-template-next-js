'use client';

import React from 'react';
import { Users, Globe, Award, Heart } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';

const styles = {
    wrapper: "py-20 md:py-32",
    header: {
        wrapper: "text-center max-w-3xl mx-auto mb-16",
        title: "text-3xl md:text-4xl font-bold text-forest dark:text-white mb-6"
    },
    grid: "grid-cols-2 md:grid-cols-4 gap-8",
    card: {
        wrapper: "text-center p-6 bg-white dark:bg-white/5 rounded-2xl border border-forest/5 dark:border-white/5",
        icon: "w-8 h-8 text-primary mx-auto mb-4 opacity-80",
        value: "text-3xl font-black text-forest dark:text-white mb-2",
        label: "text-xs font-bold uppercase tracking-widest text-forest/40 dark:text-cream/40"
    }
};

export default function StatsSection() {
    return (
        <SectionWrapper className={styles.wrapper}>
            <div className={styles.header.wrapper}>
                <h2 className={styles.header.title}>
                    Growing Together
                </h2>
            </div>
            <div className={`grid ${styles.grid}`}>
                {[
                    { icon: Users, label: "Community Members", value: "25k+" },
                    { icon: Globe, label: "Countries Served", value: "30+" },
                    { icon: Award, label: "Awards Won", value: "15" },
                    { icon: Heart, label: "5 Star Reviews", value: "8k+" },
                ].map((stat, idx) => (
                    <div key={idx} className={styles.card.wrapper}>
                        <stat.icon className={styles.card.icon} />
                        <p className={styles.card.value}>{stat.value}</p>
                        <p className={styles.card.label}>{stat.label}</p>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
}
