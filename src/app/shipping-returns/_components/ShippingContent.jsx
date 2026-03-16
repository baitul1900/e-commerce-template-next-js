'use client';

import React from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import { Truck, RotateCcw, ShieldCheck, Globe, Clock, CreditCard } from 'lucide-react';

const styles = {
    wrapper: "py-20 md:py-32",
    grid: "grid grid-cols-1 lg:grid-cols-3 gap-12",
    section: {
        wrapper: "p-8 md:p-10 bg-white dark:bg-white/5 rounded-3xl border border-forest/10 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-300",
        iconWrapper: "w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary shadow-sm",
        title: "text-2xl font-bold text-forest dark:text-white mb-6",
        list: "space-y-6",
        item: {
            wrapper: "flex gap-4",
            icon: "w-5 h-5 text-primary flex-shrink-0 mt-1",
            content: {
                label: "text-base font-bold text-forest dark:text-white mb-1",
                text: "text-sm text-forest/60 dark:text-cream/60 leading-relaxed"
            }
        }
    }
};

export default function ShippingContent() {
    return (
        <SectionWrapper className={styles.wrapper}>
            <div className={styles.grid}>
                {/* Shipping Policy */}
                <div className={styles.section.wrapper}>
                    <div className={styles.section.iconWrapper}>
                        <Truck size={32} />
                    </div>
                    <h2 className={styles.section.title}>Shipping Policy</h2>
                    <div className={styles.section.list}>
                        <div className={styles.section.item.wrapper}>
                            <Globe className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Worldwide Delivery</p>
                                <p className={styles.section.item.content.text}>We ship to over 50 countries globally with trusted logistics partners.</p>
                            </div>
                        </div>
                        <div className={styles.section.item.wrapper}>
                            <Clock className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Fast Dispatch</p>
                                <p className={styles.section.item.content.text}>Orders are processed and dispatched within 24-48 hours on business days.</p>
                            </div>
                        </div>
                        <div className={styles.section.item.wrapper}>
                            <ShieldCheck className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Tracked Shipping</p>
                                <p className={styles.section.item.content.text}>All orders include real-time tracking from dispatch to delivery.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Return Policy */}
                <div className={styles.section.wrapper}>
                    <div className={styles.section.iconWrapper}>
                        <RotateCcw size={32} />
                    </div>
                    <h2 className={styles.section.title}>Return Policy</h2>
                    <div className={styles.section.list}>
                        <div className={styles.section.item.wrapper}>
                            <Clock className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>30-Day Window</p>
                                <p className={styles.section.item.content.text}>Items can be returned within 30 days of delivery if unused and in original packaging.</p>
                            </div>
                        </div>
                        <div className={styles.section.item.wrapper}>
                            <ShieldCheck className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Easy Process</p>
                                <p className={styles.section.item.content.text}>Start a return through our portal or by contacting customer support.</p>
                            </div>
                        </div>
                        <div className={styles.section.item.wrapper}>
                            <CreditCard className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Free Exchanges</p>
                                <p className={styles.section.item.content.text}>Exchanges for different sizes or colors are free within the 30-day window.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Refunds */}
                <div className={styles.section.wrapper}>
                    <div className={styles.section.iconWrapper}>
                        <CreditCard size={32} />
                    </div>
                    <h2 className={styles.section.title}>Refunds & Credits</h2>
                    <div className={styles.section.list}>
                        <div className={styles.section.item.wrapper}>
                            <Clock className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Quick Refunds</p>
                                <p className={styles.section.item.content.text}>Refunds are processed within 5-7 business days of receiving the returned item.</p>
                            </div>
                        </div>
                        <div className={styles.section.item.wrapper}>
                            <CreditCard className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Original Method</p>
                                <p className={styles.section.item.content.text}>Refunds are issued back to the original payment method used during checkout.</p>
                            </div>
                        </div>
                        <div className={styles.section.item.wrapper}>
                            <ShieldCheck className={styles.section.item.icon} />
                            <div>
                                <p className={styles.section.item.content.label}>Store Credit</p>
                                <p className={styles.section.item.content.text}>Optionally, you can choose instant store credit for faster shopping.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
