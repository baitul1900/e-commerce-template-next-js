'use client';

import React from 'react';
import { CreditCard } from 'lucide-react';
import { useCheckout } from '@/context/CheckoutContext';

const styles = {
    container: "space-y-4", // Simplified container
    header: {
        wrapper: "pb-4 border-b border-forest/5 dark:border-white/5 mb-4",
        title: "text-lg font-bold flex items-center gap-3",
        icon: "text-primary"
    },
    list: {
        wrapper: "space-y-3",
        item: (isSelected) => `relative flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all ${isSelected
            ? 'border-primary bg-primary/5 dark:bg-primary/10'
            : 'border-forest/5 dark:border-white/5 hover:border-primary/30'
            }`,
        radio: {
            wrapper: (isSelected) => `w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 ${isSelected ? 'border-primary bg-primary' : 'border-forest/20 dark:border-white/30'
                }`,
            dot: "w-2.5 h-2.5 bg-white rounded-full"
        },
        content: {
            name: "font-bold",
            desc: "text-sm text-forest/60 dark:text-cream/70"
        }
    }
};

export default function PaymentMethod() {
    const { paymentMethod, setPaymentMethod } = useCheckout();

    return (
        <div className={styles.container}>
            <div className={styles.header.wrapper}>
                {/* <h2 className={styles.header.title}>
                    <CreditCard className={styles.header.icon} />
                    Payment Method
                </h2> */}
            </div>

            <div className={styles.list.wrapper}>
                {[
                    { id: 'online', name: 'Online Payment', desc: 'Secure (Stripe, bKash, Cards)' },
                    { id: 'cod', name: 'Cash on Delivery', desc: 'Pay when you receive the product' }
                ].map((method) => {
                    const isSelected = paymentMethod === method.id;
                    return (
                        <div
                            key={method.id}
                            onClick={() => setPaymentMethod(method.id)}
                            className={styles.list.item(isSelected)}
                        >
                            <div className={styles.list.radio.wrapper(isSelected)}>
                                {isSelected && <div className={styles.list.radio.dot} />}
                            </div>
                            <div>
                                <p className={styles.list.content.name}>{method.name}</p>
                                <p className={styles.list.content.desc}>{method.desc}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
