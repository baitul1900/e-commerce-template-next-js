'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Minus, Plus, Trash2, CheckCircle2, ChevronLeft, ChevronDown, Ticket } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';

const styles = {
    container: "bg-white dark:bg-white/[0.03] rounded-3xl shadow-lg border border-forest/10 dark:border-white/10 p-8 sticky top-24",
    header: {
        wrapper: "flex items-center justify-between mb-8",
        title: "text-2xl font-bold flex items-center gap-3",
        icon: "text-primary",
        badge: "px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider"
    },
    productList: {
        wrapper: "space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar mb-8",
        item: "flex gap-4 group",
        imageWrapper: "w-20 h-20 bg-cream/30 dark:bg-white/5 rounded-2xl overflow-hidden flex-shrink-0 border border-forest/5 dark:border-white/5",
        image: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300",
        content: "flex-grow py-1",
        row1: "flex justify-between items-start",
        name: "text-sm font-bold leading-tight pr-2 line-clamp-2",
        price: "text-sm font-black text-primary",
        controls: {
            wrapper: "flex items-center justify-between mt-3",
            qtyWrapper: "flex items-center bg-forest/5 dark:bg-white/5 rounded-xl border border-forest/10 dark:border-white/10 px-2 py-1",
            btn: "text-forest/60 dark:text-cream/80 hover:text-primary p-1 disabled:opacity-30",
            qty: "mx-3 text-xs font-bold w-6 text-center",
            deleteBtn: "text-red-400 hover:text-red-500 transition-colors p-1"
        }
    },
    accordion: {
        wrapper: "border-t border-forest/10 dark:border-white/10 divide-y divide-forest/10 dark:divide-white/10",
        item: "py-4",
        trigger: "w-full flex items-center justify-between py-2 group cursor-pointer",
        titleWrapper: "flex items-center gap-3 text-sm font-bold text-forest dark:text-white group-hover:text-primary transition-colors",
        icon: "text-primary w-5 h-5",
        chevron: (isOpen) => `w-4 h-4 text-forest/40 dark:text-cream/60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`,
        content: (isOpen) => `overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`,
        innerPadding: "pb-2 pl-1"
    },
    coupon: {
        inner: "flex gap-3",
        input: "flex-grow px-4 py-3 bg-forest/5 dark:bg-white/5 border border-forest/10 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm text-forest dark:text-white placeholder:text-forest/40 dark:placeholder:text-white/30",
        button: "rounded-xl px-4 py-3"
    },
    payment: {
        wrapper: ""
    },
    totals: {
        wrapper: "border-t border-forest/10 dark:border-white/10 pt-6 space-y-4",
        row: "flex justify-between text-forest/60 dark:text-cream/80",
        label: "font-medium",
        val: "font-bold text-forest dark:text-cream",
        primaryVal: "font-bold text-primary",
        grandTotal: {
            wrapper: "flex justify-between items-end pt-4 border-t border-forest/10 dark:border-white/10",
            label: "text-[10px] text-forest/40 dark:text-cream/50 uppercase font-bold tracking-widest mb-1",
            val: "text-4xl font-black text-forest dark:text-white",
            vatIncluded: "flex items-center gap-1.5 text-[10px] text-primary font-bold uppercase mb-1.5"
        }
    },
    cta: {
        wrapper: "mt-8 space-y-4",
        agreement: "flex items-start gap-4 p-4 bg-primary/5 dark:bg-primary/10 rounded-2xl border border-primary/20 cursor-pointer transition-all hover:bg-primary/10 dark:hover:bg-primary/20",
        checkbox: "mt-1 accent-primary w-5 h-5 cursor-pointer",
        agreementText: "text-xs text-forest/70 dark:text-cream/90 leading-relaxed font-medium",
        link: "text-primary font-bold underline",
        button: "w-full py-5 text-lg shadow-xl shadow-primary/20",
        backLink: "flex items-center justify-center gap-2 text-forest/40 dark:text-cream/60 hover:text-primary text-sm font-bold transition-colors mt-2"
    }
};

export default function OrderSummary({ isAgreed, setIsAgreed, onPlaceOrder }) {
    const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
    const [couponCode, setCouponCode] = useState('');
    const [expandedSection, setExpandedSection] = useState('payment'); // 'payment' | 'coupon' | null

    const toggleSection = (section) => {
        setExpandedSection(prev => prev === section ? null : section);
    };

    const vat = cartTotal * 0.05;
    const total = cartTotal + vat;

    return (
        <div className={styles.container}>
            <div className={styles.header.wrapper}>
                <h2 className={styles.header.title}>
                    <ShoppingBag className={styles.header.icon} />
                    Order Summary
                </h2>
                <span className={styles.header.badge}>
                    {cartItems.length} Items
                </span>
            </div>

            {/* Product List */}
            <div className={styles.productList.wrapper}>
                {cartItems.map(item => (
                    <div key={item.id} className={styles.productList.item}>
                        <div className={styles.productList.imageWrapper}>
                            <img src={item.image} alt={item.name} className={styles.productList.image} />
                        </div>
                        <div className={styles.productList.content}>
                            <div className={styles.productList.row1}>
                                <h3 className={styles.productList.name}>{item.name}</h3>
                                <p className={styles.productList.price}>${item.price.toFixed(2)}</p>
                            </div>
                            <div className={styles.productList.controls.wrapper}>
                                <div className={styles.productList.controls.qtyWrapper}>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className={styles.productList.controls.btn}
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className={styles.productList.controls.qty}>{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className={styles.productList.controls.btn}
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className={styles.productList.controls.deleteBtn}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Accordion Sections */}
            <div className={styles.accordion.wrapper}>

                {/* Coupon Section */}
                <div className={styles.accordion.item}>
                    <button
                        className={styles.accordion.trigger}
                        onClick={() => toggleSection('coupon')}
                    >
                        <div className={styles.accordion.titleWrapper}>
                            <Ticket className={styles.accordion.icon} />
                            Have a Coupon?
                        </div>
                        <ChevronDown className={styles.accordion.chevron(expandedSection === 'coupon')} />
                    </button>
                    <div className={styles.accordion.content(expandedSection === 'coupon')}>
                        <div className={styles.accordion.innerPadding}>
                            <div className={styles.coupon.inner}>
                                <input
                                    type="text"
                                    placeholder="Coupon Code"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    className={styles.coupon.input}
                                />
                                <Button variant="secondary" size="sm" className={styles.coupon.button}>
                                    Apply
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>



            </div>

            {/* Totals */}
            <div className={styles.totals.wrapper}>
                <div className={styles.totals.row}>
                    <span className={styles.totals.label}>Subtotal</span>
                    <span className={styles.totals.val}>${cartTotal.toFixed(2)}</span>
                </div>
                <div className={styles.totals.row}>
                    <span className={styles.totals.label}>VAT (5%)</span>
                    <span className={styles.totals.primaryVal}>${vat.toFixed(2)}</span>
                </div>
                <div className={styles.totals.grandTotal.wrapper}>
                    <div>
                        <p className={styles.totals.grandTotal.label}>Total Amount</p>
                        <p className={styles.totals.grandTotal.val}>${total.toFixed(2)}</p>
                    </div>
                    <div className={styles.totals.grandTotal.vatIncluded}>
                        <CheckCircle2 size={12} /> VAT Included
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className={styles.cta.wrapper}>
                <label className={styles.cta.agreement}>
                    <input
                        type="checkbox"
                        className={styles.cta.checkbox}
                        checked={isAgreed}
                        onChange={(e) => setIsAgreed(e.target.checked)}
                    />
                    <span className={styles.cta.agreementText}>
                        I agree to the <span className={styles.cta.link}>Terms & Conditions</span> and understand how my data is used for this order.
                    </span>
                </label>

                <Button
                    className={styles.cta.button}
                    disabled={!isAgreed}
                    onClick={onPlaceOrder}
                >
                    Place Order Now
                </Button>

                <Link href="/products" className={styles.cta.backLink}>
                    <ChevronLeft size={18} /> Continue Shopping
                </Link>
            </div>
        </div>
    );
}
