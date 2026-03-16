'use client';

import React from 'react';
import { ShoppingBag, ChevronUp, X } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';

const styles = {
    fixedBar: {
        wrapper: "lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-forest/90 backdrop-blur-xl p-5 border-t border-forest/10 dark:border-white/10 shadow-[0_-15px_40px_rgba(0,0,0,0.2)] z-[50]",
        container: "max-w-6xl mx-auto flex flex-col gap-4",
        agreement: {
            label: "flex items-center gap-3 bg-forest/5 dark:bg-white/5 p-3 rounded-xl border border-forest/10 dark:border-white/10",
            checkbox: "accent-primary w-5 h-5",
            text: "text-[11px] text-forest/60 dark:text-cream/90 font-bold",
            link: "text-primary"
        },
        controls: {
            wrapper: "flex items-center justify-between gap-6",
            info: "flex flex-col",
            label: "text-[10px] text-forest/40 dark:text-cream/60 font-bold uppercase tracking-widest leading-none mb-1.5",
            amount: "text-2xl font-black text-forest dark:text-white leading-none",
            toggle: "text-[10px] text-primary font-black flex items-center gap-1 mt-2 active:opacity-60 uppercase tracking-wider",
            button: "flex-grow py-4 shadow-lg shadow-primary/20 h-14"
        }
    },
    sheet: {
        overlay: "lg:hidden fixed inset-0 bg-forest/40 backdrop-blur-md z-[60] transition-opacity duration-300",
        container: "lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#1a2b1f] z-[61] rounded-t-[40px] p-8 max-h-[85vh] overflow-y-auto transform transition-transform duration-500 ease-out shadow-2xl border-t border-white/10",
        handle: "w-16 h-1.5 bg-forest/10 dark:bg-white/10 rounded-full mx-auto mb-8",
        header: {
            wrapper: "flex items-center justify-between mb-8",
            title: "text-xl font-bold flex items-center gap-3",
            icon: "text-primary",
            closeBtn: "p-2 bg-forest/5 dark:bg-white/10 rounded-full"
        },
        list: {
            wrapper: "space-y-6 mb-10",
            item: "flex gap-4",
            imageWrapper: "w-20 h-20 bg-cream/30 dark:bg-white/5 rounded-2xl overflow-hidden flex-shrink-0 border border-forest/5 dark:border-white/5",
            image: "w-full h-full object-cover",
            content: {
                wrapper: "flex-grow pt-1",
                row1: "flex justify-between",
                name: "text-sm font-bold leading-tight pr-4",
                price: "text-sm font-black text-primary",
                meta: "text-xs text-forest/40 dark:text-cream/60 mt-1 font-bold italic"
            }
        },
        totals: {
            wrapper: "space-y-4 pt-8 border-t border-forest/10 dark:border-white/10 mb-6",
            row: "flex justify-between text-forest/60 dark:text-cream/80 text-sm font-bold",
            primaryVal: "text-primary",
            totalRow: "flex justify-between items-center py-4",
            totalRes: "text-3xl font-black"
        },
        confirmBtn: "w-full py-5 shadow-lg shadow-primary/20"
    }
};

export default function MobileActionSheet({ isAgreed, setIsAgreed, onPlaceOrder, isSheetOpen, setIsSheetOpen }) {
    const { cartItems, cartTotal } = useCart();

    const vat = cartTotal * 0.05;
    const total = cartTotal + vat;

    return (
        <>
            {/* Mobile Fixed Action Bar */}
            <div className={styles.fixedBar.wrapper}>
                <div className={styles.fixedBar.container}>
                    <label className={styles.fixedBar.agreement.label}>
                        <input
                            type="checkbox"
                            className={styles.fixedBar.agreement.checkbox}
                            checked={isAgreed}
                            onChange={(e) => setIsAgreed(e.target.checked)}
                        />
                        <span className={styles.fixedBar.agreement.text}>
                            I agree to the <span className={styles.fixedBar.agreement.link}>Terms</span> & <span className={styles.fixedBar.agreement.link}>Privacy Policy</span>.
                        </span>
                    </label>

                    <div className={styles.fixedBar.controls.wrapper}>
                        <div className={styles.fixedBar.controls.info}>
                            <p className={styles.fixedBar.controls.label}>Payable</p>
                            <p className={styles.fixedBar.controls.amount}>${total.toFixed(2)}</p>
                            <button
                                onClick={() => setIsSheetOpen(true)}
                                className={styles.fixedBar.controls.toggle}
                            >
                                {cartItems.length} items <ChevronUp size={14} />
                            </button>
                        </div>
                        <Button
                            className={styles.fixedBar.controls.button}
                            disabled={!isAgreed}
                            onClick={onPlaceOrder}
                        >
                            Place Order
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Sheet Sidebar */}
            {isSheetOpen && (
                <>
                    <div className={styles.sheet.overlay} onClick={() => setIsSheetOpen(false)} />
                    <div className={styles.sheet.container}>
                        <div className={styles.sheet.handle} />
                        <div className={styles.sheet.header.wrapper}>
                            <h3 className={styles.sheet.header.title}>
                                <ShoppingBag className={styles.sheet.header.icon} /> Order Details
                            </h3>
                            <button onClick={() => setIsSheetOpen(false)} className={styles.sheet.header.closeBtn}><X size={20} /></button>
                        </div>

                        <div className={styles.sheet.list.wrapper}>
                            {cartItems.map(item => (
                                <div key={item.id} className={styles.sheet.list.item}>
                                    <div className={styles.sheet.list.imageWrapper}>
                                        <img src={item.image} className={styles.sheet.list.image} />
                                    </div>
                                    <div className={styles.sheet.list.content.wrapper}>
                                        <div className={styles.sheet.list.content.row1}>
                                            <p className={styles.sheet.list.content.name}>{item.name}</p>
                                            <p className={styles.sheet.list.content.price}>${item.price.toFixed(2)}</p>
                                        </div>
                                        <p className={styles.sheet.list.content.meta}>{item.category} × {item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Coupon Section */}
                        <div className="space-y-4 mb-6">
                            <h4 className="text-lg font-bold">Apply Coupon</h4>
                            <input
                                type="text"
                                placeholder="Enter coupon code"
                                className="w-full p-3 border border-forest/10 dark:border-white/10 rounded-lg"
                            />
                            <Button className="w-full">Apply Coupon</Button>
                        </div>

                        {/* Payment Method Section */}
                        <div className="space-y-4 mb-6">
                            <h4 className="text-lg font-bold">Payment Method</h4>
                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="payment" value="credit-card" className="accent-primary" />
                                    Credit Card
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="payment" value="paypal" className="accent-primary" />
                                    PayPal
                                </label>
                            </div>
                        </div>

                        <div className={styles.sheet.totals.wrapper}>
                            <div className={styles.sheet.totals.row}>
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className={styles.sheet.totals.row}>
                                <span>VAT (5%)</span>
                                <span className={styles.sheet.totals.primaryVal}>${vat.toFixed(2)}</span>
                            </div>
                            <div className={styles.sheet.totals.totalRow}>
                                <span className="font-bold">Total Amount</span>
                                <span className={styles.sheet.totals.totalRes}>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <Button
                            onClick={() => setIsSheetOpen(false)}
                            className={styles.sheet.confirmBtn}
                        >
                            Confirm & Continue
                        </Button>
                    </div>
                </>
            )}
        </>
    );
}
