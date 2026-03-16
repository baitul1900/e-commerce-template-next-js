'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';

const styles = {
    container: "bg-primary text-white py-20 md:py-24",
    wrapper: "text-center",
    title: "text-3xl md:text-5xl font-bold mb-8",
    desc: "text-white/80 text-xl max-w-2xl mx-auto mb-10",
    button: "h-16 px-10 text-lg shadow-2xl shadow-black/20"
};

export default function AboutCTA() {
    return (
        <div className={styles.container}>
            <SectionWrapper className={styles.wrapper}>
                <h2 className={styles.title}>Ready to experience quality?</h2>
                <p className={styles.desc}>
                    Explore our latest collection and find the perfect addition to your lifestyle.
                </p>
                <Link href="/products">
                    <Button
                        variant="white-solid"
                        size="lg"
                        rightIcon={ArrowRight}
                        className={styles.button}
                    >
                        Shop Now
                    </Button>
                </Link>
            </SectionWrapper>
        </div>
    );
}
