import React from 'react';
import Link from 'next/link';
import { Package } from 'lucide-react';
import Button from '@/components/ui/Button';

const styles = {
    container: "bg-white dark:bg-white/5 rounded-2xl p-12 text-center shadow-sm border border-forest/10 dark:border-white/10 flex flex-col items-center",
    icon: "w-16 h-16 text-forest/20 dark:text-cream/20 mb-4",
    title: "text-xl font-bold text-forest dark:text-cream mb-2",
    description: "text-forest/60 dark:text-cream/60 mb-6"
};

export default function EmptyOrders() {
    return (
        <div className={styles.container}>
            <Package className={styles.icon} />
            <h2 className={styles.title}>No orders yet</h2>
            <p className={styles.description}>Looks like you haven't made any purchases with us.</p>
            <Link href="/products">
                <Button variant="primary">Start Shopping</Button>
            </Link>
        </div>
    );
}
