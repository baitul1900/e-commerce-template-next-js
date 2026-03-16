'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft, ShieldCheck, CreditCard } from 'lucide-react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Button from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import CheckoutForm from './_components/CheckoutForm';
import OrderSummary from './_components/OrderSummary';
import MobileActionSheet from './_components/MobileActionSheet';
import PaymentMethod from './_components/PaymentMethod';

export default function CheckoutPage() {
    const { cartItems } = useCart();

    // State for coordination between components
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [isAgreed, setIsAgreed] = useState(false);

    // Handle body scroll locking when mobile summary sheet is open
    useEffect(() => {
        if (isSheetOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isSheetOpen]);

    const handlePlaceOrder = () => {
        if (!isAgreed) return;
        alert('Order Placed Successfully!');
        // Implement actual order placement logic here
    };

    if (cartItems.length === 0) {
        return (
            <SectionWrapper className="py-20 min-h-screen text-center flex flex-col items-center justify-center gap-6">
                <ShoppingBag className="w-24 h-24 text-forest/20 dark:text-cream/20" />
                <h2 className="text-2xl font-bold text-forest dark:text-cream">Your cart is empty</h2>
                <Link href="/products">
                    <Button variant="primary" leftIcon={ChevronLeft}>Start Shopping</Button>
                </Link>
            </SectionWrapper>
        );
    }

    return (
        <SectionWrapper className="py-8 md:py-12 min-h-screen bg-background-light dark:bg-background-dark pb-32 md:pb-12 text-forest dark:text-cream">
            <div className="">
                {/* Header Info */}


                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left: Checkout Form */}
                    <div className="lg:col-span-7 space-y-6">
                        <CheckoutForm />

                        {/* Payment Method Section positioned on the left side */}
                        <div className="bg-white dark:bg-white/[0.03] rounded-3xl shadow-sm border border-forest/10 dark:border-white/10 overflow-hidden">
                            <div className="p-6 border-b border-forest/5 dark:border-white/5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                                <h2 className="text-xl font-bold flex items-center gap-3">
                                    <CreditCard className="text-primary" />
                                    Payment Method
                                </h2>
                            </div>
                            <div className="p-6">
                                <PaymentMethod />
                            </div>
                        </div>
                    </div>

                    {/* Right: Order Summary (Desktop) */}
                    <div className="lg:col-span-5 hidden lg:block sticky top-24">
                        <OrderSummary
                            isAgreed={isAgreed}
                            setIsAgreed={setIsAgreed}
                            onPlaceOrder={handlePlaceOrder}
                        />
                    </div>
                </div>
            </div>

            <MobileActionSheet
                isAgreed={isAgreed}
                setIsAgreed={setIsAgreed}
                onPlaceOrder={handlePlaceOrder}
                isSheetOpen={isSheetOpen}
                setIsSheetOpen={setIsSheetOpen}
            />
        </SectionWrapper>
    );
}
