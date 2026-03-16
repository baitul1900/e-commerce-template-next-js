'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Package, Search, CheckCircle2, Truck, Box } from 'lucide-react';

const styles = {
    wrapper: "max-w-2xl mx-auto -mt-8 relative z-20",
    card: "bg-white dark:bg-white/5 p-8 md:p-12 rounded-3xl border border-forest/10 dark:border-white/10 shadow-2xl backdrop-blur-sm",
    form: {
        title: "text-2xl font-bold text-forest dark:text-white mb-2 text-center",
        subtitle: "text-forest/60 dark:text-cream/60 text-sm mb-8 text-center",
        grid: "space-y-4",
        button: "w-full mt-6 h-14 text-lg"
    },
    result: {
        wrapper: "mt-12 pt-12 border-t border-forest/5 dark:border-white/5",
        status: "flex items-center gap-4 mb-8 p-4 bg-primary/5 dark:bg-primary/10 rounded-2xl border border-primary/20",
        statusIcon: "w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20",
        statusText: {
            label: "text-xs font-bold text-primary uppercase tracking-widest",
            value: "text-lg font-bold text-forest dark:text-white"
        },
        timeline: {
            wrapper: "space-y-6",
            item: "flex gap-6 relative",
            iconWrapper: "w-10 h-10 rounded-full bg-forest/5 dark:bg-white/5 border border-forest/10 dark:border-white/10 flex items-center justify-center flex-shrink-0 z-10",
            iconActive: "bg-primary text-white border-primary",
            line: "absolute left-5 top-10 w-0.5 h-full bg-forest/5 dark:bg-white/5",
            lineActive: "bg-primary/30",
            content: {
                title: "text-sm font-bold text-forest dark:text-white",
                date: "text-xs text-forest/40 dark:text-cream/40"
            }
        }
    }
};

export default function TrackForm() {
    const [orderId, setOrderId] = useState('');
    const [email, setEmail] = useState('');
    const [isTracking, setIsTracking] = useState(false);
    const [showResult, setShowResult] = useState(false);

    const handleTrack = (e) => {
        e.preventDefault();
        setIsTracking(true);
        // Simulate API call
        setTimeout(() => {
            setIsTracking(false);
            setShowResult(true);
        }, 1500);
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <h2 className={styles.form.title}>Find Your Order</h2>
                <p className={styles.form.subtitle}>Enter your order ID and the email address used during checkout.</p>

                <form onSubmit={handleTrack} className={styles.form.grid}>
                    <Input
                        label="Order ID"
                        placeholder="e.g. ORD-123456"
                        required
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        leftIcon={Package}
                    />
                    <Input
                        label="Email Address"
                        placeholder="john@example.com"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Button
                        type="submit"
                        className={styles.form.button}
                        rightIcon={isTracking ? null : Search}
                        isLoading={isTracking}
                    >
                        {isTracking ? 'Searching...' : 'Track Now'}
                    </Button>
                </form>

                {showResult && (
                    <div className={styles.result.wrapper}>
                        <div className={styles.result.status}>
                            <div className={styles.result.statusIcon}>
                                <Truck size={24} />
                            </div>
                            <div>
                                <p className={styles.result.statusText.label}>Current Status</p>
                                <p className={styles.result.statusText.value}>In Transit - Arriving Tomorrow</p>
                            </div>
                        </div>

                        <div className={styles.result.timeline.wrapper}>
                            {[
                                { title: "Order Picked Up", date: "Oct 24, 2023 - 10:30 AM", icon: Box, active: true },
                                { title: "In Transit", date: "Oct 25, 2023 - 02:15 PM", icon: Truck, active: true },
                                { title: "Out for Delivery", date: "Pending", icon: Truck, active: false },
                                { title: "Delivered", date: "Pending", icon: CheckCircle2, active: false }
                            ].map((step, idx, arr) => (
                                <div key={idx} className={styles.result.timeline.item}>
                                    {idx !== arr.length - 1 && (
                                        <div className={`${styles.result.timeline.line} ${step.active && arr[idx + 1].active ? styles.result.timeline.lineActive : ''}`} />
                                    )}
                                    <div className={`${styles.result.timeline.iconWrapper} ${step.active ? styles.result.timeline.iconActive : ''}`}>
                                        <step.icon size={18} />
                                    </div>
                                    <div>
                                        <p className={styles.result.timeline.content.title}>{step.title}</p>
                                        <p className={styles.result.timeline.content.date}>{step.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
