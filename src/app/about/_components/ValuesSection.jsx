'use client';

import React from 'react';
import { Leaf, ShieldCheck, Heart } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';

const styles = {
    container: "bg-white dark:bg-white/[0.02] py-20 md:py-32 border-y border-forest/5 dark:border-white/5",
    header: {
        wrapper: "text-center max-w-3xl mx-auto mb-20",
        title: "text-3xl md:text-4xl font-bold text-forest dark:text-white mb-6",
        desc: "text-forest/60 dark:text-cream/60 text-lg"
    },
    grid: "grid-cols-1 md:grid-cols-3 gap-8",
    card: {
        wrapper: "bg-background-light dark:bg-white/5 p-10 rounded-3xl border border-forest/5 dark:border-white/5 hover:border-primary/30 transition-all duration-300 group",
        iconWrapper: "w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:scale-110 transition-all duration-300",
        icon: "w-8 h-8 text-primary group-hover:text-white transition-colors",
        title: "text-xl font-bold text-forest dark:text-white mb-4",
        desc: "text-forest/60 dark:text-cream/60 leading-relaxed"
    }
};

export default function ValuesSection() {
    return (
        <div className={styles.container}>
            <SectionWrapper>
                <div className={styles.header.wrapper}>
                    <h2 className={styles.header.title}>
                        Core Values That Drive Us
                    </h2>
                    <p className={styles.header.desc}>
                        These principles guide every decision we make, from product selection to customer service.
                    </p>
                </div>

                <div className={`grid ${styles.grid}`}>
                    {[
                        {
                            icon: Leaf,
                            title: "Sustainability",
                            desc: "We are committed to eco-friendly practices and sustainable sourcing for a better planet."
                        },
                        {
                            icon: ShieldCheck,
                            title: "Quality Assurance",
                            desc: "Every item undergoes strict quality checks to ensure it stands the test of time."
                        },
                        {
                            icon: Heart,
                            title: "Customer First",
                            desc: "Your satisfaction is our priority. We go above and beyond to provide exceptional service."
                        }
                    ].map((value, idx) => (
                        <div key={idx} className={styles.card.wrapper}>
                            <div className={styles.card.iconWrapper}>
                                <value.icon className={styles.card.icon} />
                            </div>
                            <h3 className={styles.card.title}>{value.title}</h3>
                            <p className={styles.card.desc}>
                                {value.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
