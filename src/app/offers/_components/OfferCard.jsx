'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import Button from '@/components/ui/Button';

const styles = {
    card: {
        wrapper: "bg-white dark:bg-white/5 rounded-3xl overflow-hidden border border-forest/5 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full",
        imageWrapper: "relative h-64 overflow-hidden",
        image: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500",
        badge: "absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg",
        content: "p-6 flex flex-col flex-grow",
        meta: {
            wrapper: "flex items-center gap-4 text-xs font-bold text-forest/40 dark:text-cream/50 uppercase tracking-wider mb-3",
            item: "flex items-center gap-1.5"
        },
        title: "text-xl font-bold text-forest dark:text-white mb-2 leading-tight group-hover:text-primary transition-colors",
        desc: "text-forest/60 dark:text-cream/60 text-sm mb-4 line-clamp-2",
        price: {
            wrapper: "mt-auto pt-4 border-t border-forest/5 dark:border-white/5 flex items-center justify-between",
            original: "text-forest/40 dark:text-cream/40 line-through text-sm font-bold",
            current: "text-2xl font-black text-primary"
        },
        button: "w-full mt-4"
    }
};

export default function OfferCard({ offer }) {
    return (
        <div className={styles.card.wrapper}>
            <div className={styles.card.imageWrapper}>
                <img
                    src={offer.image}
                    alt={offer.title}
                    className={styles.card.image}
                />
                <span className={styles.card.badge}>
                    {offer.discount}
                </span>
            </div>
            <div className={styles.card.content}>
                <div className={styles.card.meta.wrapper}>
                    <div className={styles.card.meta.item}>
                        <Clock size={12} /> {offer.validity}
                    </div>
                    {offer.code && (
                        <div className={styles.card.meta.item}>
                            <Tag size={12} /> Code: {offer.code}
                        </div>
                    )}
                </div>
                <h3 className={styles.card.title}>{offer.title}</h3>
                <p className={styles.card.desc}>{offer.description}</p>

                <div className={styles.card.price.wrapper}>
                    {offer.originalPrice && (
                        <span className={styles.card.price.original}>${offer.originalPrice}</span>
                    )}
                    <span className={styles.card.price.current}>${offer.price}</span>
                </div>

                <Link href={offer.link || '/products'}>
                    <Button
                        variant="primary-solid"
                        className={styles.card.button}
                        rightIcon={ArrowRight}
                    >
                        Shop Now
                    </Button>
                </Link>
            </div>
        </div>
    );
}
