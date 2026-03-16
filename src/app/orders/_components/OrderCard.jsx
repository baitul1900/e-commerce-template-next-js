import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, CheckCircle2, Copy } from 'lucide-react';
import Button from '@/components/ui/Button';
import InvoiceModal from './InvoiceModal';

const styles = {
    card: "bg-white dark:bg-white/5 rounded-2xl shadow-sm border border-forest/10 dark:border-white/10 overflow-hidden transition-all hover:shadow-md",
    header: "p-5 md:p-6 bg-forest/5 dark:bg-black/20 border-b border-forest/5 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4",
    headerInfoContainer: "flex flex-wrap items-center gap-x-6 gap-y-2",
    label: "text-xs text-forest/60 dark:text-cream/60 uppercase font-semibold tracking-wider mb-1",
    value: "font-medium text-forest dark:text-cream",
    idContainer: "flex items-center gap-2",
    copyButton: "text-forest/40 hover:text-primary transition-colors",
    copyIcon: "w-3.5 h-3.5",
    statusContainer: "flex items-center gap-3 self-start md:self-auto",
    statusBadge: "px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5",
    statusIcon: "w-3.5 h-3.5",
    body: "p-5 md:p-6",
    itemsContainer: "space-y-4",
    itemRow: "flex gap-4 items-center",
    imageContainer: "w-16 h-16 rounded-xl overflow-hidden bg-forest/5 dark:bg-white/5 flex-shrink-0",
    image: "w-full h-full object-cover",
    itemDetails: "flex-1 min-w-0",
    itemName: "font-semibold text-forest dark:text-cream truncate mb-1",
    itemQty: "text-sm text-forest/60 dark:text-cream/60",
    itemPrice: "font-medium text-forest dark:text-cream whitespace-nowrap",
    footer: "mt-6 pt-6 border-t border-forest/5 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4",
    trackContainer: "flex items-center gap-2 text-sm text-primary font-medium hover:underline cursor-pointer",
    trackIcon: "w-4 h-4",
    actionsContainer: "flex gap-3 w-full sm:w-auto",
    actionButton: "flex-1 sm:flex-none text-sm h-10"
};

export default function OrderCard({ order, getStatusColor, handleCopy }) {
    const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

    return (
        <div className={styles.card}>
            {/* Order Header */}
            <div className={styles.header}>
                <div className={styles.headerInfoContainer}>
                    <div>
                        <p className={styles.label}>Order Placed</p>
                        <p className={styles.value}>{order.date}</p>
                    </div>
                    <div>
                        <p className={styles.label}>Total</p>
                        <p className={styles.value}>${order.total.toFixed(2)}</p>
                    </div>
                    <div>
                        <p className={styles.label}>Order #</p>
                        <div className={styles.idContainer}>
                            <p className={styles.value}>{order.id}</p>
                            <button onClick={() => handleCopy(order.id)} className={styles.copyButton}>
                                <Copy className={styles.copyIcon} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className={styles.statusContainer}>
                    <span className={`${styles.statusBadge} ${getStatusColor(order.status)}`}>
                        {order.status.toLowerCase() === 'delivered' && <CheckCircle2 className={styles.statusIcon} />}
                        {order.status}
                    </span>
                </div>
            </div>

            {/* Order Items */}
            <div className={styles.body}>
                <div className={styles.itemsContainer}>
                    {order.items.map((item, idx) => (
                        <div key={idx} className={styles.itemRow}>
                            <div className={styles.imageContainer}>
                                <img src={item.image} alt={item.name} className={styles.image} />
                            </div>
                            <div className={styles.itemDetails}>
                                <h4 className={styles.itemName}>{item.name}</h4>
                                <p className={styles.itemQty}>Qty: {item.quantity}</p>
                            </div>
                            <div className={styles.itemPrice}>
                                ${item.price.toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>
                <div className={styles.footer}>
                    <Link href={`/track-order?id=${order.id}`} className={styles.trackContainer}>
                        <span>Track package</span>
                        <ChevronRight className={styles.trackIcon} />
                    </Link>
                    <div className={styles.actionsContainer}>
                        <Button variant="outline" className={styles.actionButton} onClick={() => setIsInvoiceOpen(true)}>View Invoice</Button>
                        <Button variant="primary" className={styles.actionButton}>Buy Again</Button>
                    </div>
                </div>
            </div>

            <InvoiceModal
                isOpen={isInvoiceOpen}
                onClose={() => setIsInvoiceOpen(false)}
                order={order}
            />
        </div>
    );
}
