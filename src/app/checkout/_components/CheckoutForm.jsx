'use client';

import React from 'react';
import { Truck } from 'lucide-react';
import Input from '@/components/ui/Input';
import { useCheckout } from '@/context/CheckoutContext';

const styles = {
    container: "bg-white dark:bg-white/[0.03] rounded-3xl shadow-sm border border-forest/10 dark:border-white/10 overflow-hidden",
    header: {
        wrapper: "p-6 border-b border-forest/5 dark:border-white/5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4",
        title: "text-xl font-bold flex items-center gap-3",
        icon: "text-primary",
        loginBtn: "text-sm font-semibold text-primary hover:underline text-left"
    },
    form: {
        wrapper: "p-6 space-y-6",
        grid: "grid-cols-1 md:grid-cols-2 gap-6",
        input: "dark:text-white",
        fullWidthInput: "md:col-span-2 dark:text-white",
        selectWrapper: "flex flex-col gap-2",
        label: "text-sm font-bold text-forest dark:text-cream/90",
        select: "w-full px-4 py-3 rounded-xl border border-forest/10 dark:border-white/10 bg-white dark:bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-forest dark:text-white appearance-none cursor-pointer text-sm font-medium",
        option: "bg-white dark:bg-forest",
        textareaWrapper: "md:col-span-2 flex flex-col gap-2",
        textarea: "w-full px-4 py-3 rounded-xl border border-forest/10 dark:border-white/10 bg-white dark:bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all h-24 resize-none text-forest dark:text-white text-sm font-medium"
    }
};

export default function CheckoutForm() {
    const { user, shippingAddress, updateShippingAddress } = useCheckout();

    return (
        <div className={styles.container}>
            <div className={styles.header.wrapper}>
                <h2 className={styles.header.title}>
                    <Truck className={styles.header.icon} />
                    Shipping Details
                </h2>
                {!user && (
                    <button className={styles.header.loginBtn}>
                        Already have an account? Login
                    </button>
                )}
            </div>

            <div className={styles.form.wrapper}>
                <div className={`grid ${styles.form.grid}`}>
                    <Input
                        label="Full Name"
                        placeholder="John Doe"
                        required
                        value={shippingAddress.name}
                        onChange={(e) => updateShippingAddress({ name: e.target.value })}
                        className={styles.form.fullWidthInput}
                    />
                    <Input
                        label="Email Address"
                        placeholder="john@example.com"
                        type="email"
                        required
                        className={styles.form.fullWidthInput}
                        value={shippingAddress.email}
                        onChange={(e) => updateShippingAddress({ email: e.target.value })}
                    />
                    <Input
                        label="Phone Number"
                        placeholder="01700000000"
                        type="tel"
                        required
                        prefix="+88"
                        value={shippingAddress.phone}
                        onChange={(e) => updateShippingAddress({ phone: e.target.value })}
                        className={styles.form.input}
                    />
                    <div className={styles.form.selectWrapper}>
                        <label className={styles.form.label}>City *</label>
                        <select
                            value={shippingAddress.city}
                            onChange={(e) => updateShippingAddress({ city: e.target.value })}
                            className={styles.form.select}
                            required
                        >
                            <option value="" className={styles.form.option}>Select City</option>
                            <option value="Dhaka" className={styles.form.option}>Dhaka</option>
                            <option value="Chittagong" className={styles.form.option}>Chittagong</option>
                            <option value="Khulna" className={styles.form.option}>Khulna</option>
                            <option value="Rajshahi" className={styles.form.option}>Rajshahi</option>
                            <option value="Barishal" className={styles.form.option}>Barishal</option>
                            <option value="Sylhet" className={styles.form.option}>Sylhet</option>
                            <option value="Rangpur" className={styles.form.option}>Rangpur</option>
                            <option value="Mymensingh" className={styles.form.option}>Mymensingh</option>
                            <option value="Comilla" className={styles.form.option}>Comilla</option>
                            <option value="Gazipur" className={styles.form.option}>Gazipur</option>
                        </select>
                    </div>

                    <Input
                        label="Zip Code"
                        placeholder="1205"
                        required
                        value={shippingAddress.zipCode || ''}
                        onChange={(e) => updateShippingAddress({ zipCode: e.target.value })}
                        className={styles.form.input}
                    />

                    <Input
                        label="Region"
                        value="Bangladesh"
                        readOnly
                        className={styles.form.input}
                    />

                    <div className={styles.form.textareaWrapper}>
                        <label className={styles.form.label}>Full Delivery Address *</label>
                        <textarea
                            placeholder="House No, Street Name, Apartment, etc."
                            required
                            value={shippingAddress.address}
                            onChange={(e) => updateShippingAddress({ address: e.target.value })}
                            className={styles.form.textarea}
                        ></textarea>
                    </div>
                </div>
            </div>
        </div>
    );
}
