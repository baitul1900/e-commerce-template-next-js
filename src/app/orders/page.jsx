'use client';

import React from 'react';
import Link from 'next/link';
import SectionWrapper from '@/components/layout/SectionWrapper';
import OrderCard from './_components/OrderCard';
import EmptyOrders from './_components/EmptyOrders';

// Dummy static orders for demonstration
const MOCK_ORDERS = [
    {
        id: 'ORD-2024-8921',
        date: 'Oct 24, 2024',
        status: 'Delivered',
        total: 124.50,
        items: [
            { name: 'Organic Lavender Face Cream', quantity: 1, price: 34.00, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=200&auto=format&fit=crop' },
            { name: 'Pure Eucalyptus Essential Oil', quantity: 2, price: 45.25, image: 'https://images.unsplash.com/photo-1608528577091-a67b43a941ef?q=80&w=200&auto=format&fit=crop' }
        ]
    },
    {
        id: 'ORD-2024-7432',
        date: 'Sep 12, 2024',
        status: 'Processing',
        total: 89.99,
        items: [
            { name: 'Handcrafted Ceramic Vase', quantity: 1, price: 89.99, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=200&auto=format&fit=crop' }
        ]
    }
];

export default function OrdersPage() {

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        // Simple visual feedback could be added here, like a toast
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'delivered': return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-500/10 border-green-200 dark:border-green-500/20';
            case 'processing': return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20';
            case 'shipped': return 'text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/20';
            default: return 'text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-500/10 border-gray-200 dark:border-gray-500/20';
        }
    };

    const styles = {
        main: "min-h-screen bg-background-light dark:bg-background-dark pt-24 pb-16",
        container: "max-w-4xl mx-auto",
        header: "mb-8",
        title: "text-3xl md:text-4xl font-bold text-forest dark:text-cream mb-2",
        subtitle: "text-primary/80 dark:text-primary/70",
        orderList: "space-y-6"
    };

    return (
        <main className={styles.main}>
            <SectionWrapper>
                <div className={styles.container}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>My Orders</h1>
                        <p className={styles.subtitle}>View and track your previous purchases</p>
                    </div>

                    {MOCK_ORDERS.length === 0 ? (
                        <EmptyOrders />
                    ) : (
                        <div className={styles.orderList}>
                            {MOCK_ORDERS.map((order) => (
                                <OrderCard
                                    key={order.id}
                                    order={order}
                                    getStatusColor={getStatusColor}
                                    handleCopy={handleCopy}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </SectionWrapper>
        </main>
    );
}
