'use client';

import React, { useState } from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function ProfilePage() {
    const [address, setAddress] = useState({
        country: 'Bangladesh',
        city: 'Dhaka',
        addressLine: '',
        zipCode: ''
    });
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setAddress(prev => ({
            ...prev,
            [id]: value
        }));
        setSaveSuccess(false); // Reset success message when editing
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setSaveSuccess(false);

        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            setSaveSuccess(true);
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-background-light dark:bg-background-dark pt-24 pb-16">
            <SectionWrapper>
                <div className="max-w-3xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl md:text-4xl font-bold text-forest dark:text-cream mb-2">My Profile</h1>
                        <p className="text-primary/80 dark:text-primary/70">Manage your shipping address</p>
                    </div>

                    <div className="bg-white dark:bg-white/5 rounded-2xl p-6 md:p-8 shadow-sm border border-forest/10 dark:border-white/10">
                        <h2 className="text-xl font-bold text-forest dark:text-cream mb-6">Shipping Address</h2>

                        <form onSubmit={handleSave} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2 md:col-span-2">
                                    <label htmlFor="country" className="text-sm font-semibold text-forest dark:text-cream">
                                        Country / Region <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="country"
                                            value={address.country}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border bg-white dark:bg-white/5 border-forest/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-forest dark:text-white text-sm font-medium appearance-none"
                                        >
                                            <option value="Bangladesh" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Bangladesh</option>
                                            <option value="United States" className="text-forest bg-white dark:bg-background-dark dark:text-cream">United States</option>
                                            <option value="Canada" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Canada</option>
                                            <option value="United Kingdom" className="text-forest bg-white dark:bg-background-dark dark:text-cream">United Kingdom</option>
                                            <option value="Australia" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Australia</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-forest/60 dark:text-white/60">
                                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2 md:col-span-2">
                                    <label htmlFor="city" className="text-sm font-semibold text-forest dark:text-cream">
                                        City <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            id="city"
                                            value={address.city}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border bg-white dark:bg-white/5 border-forest/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-forest dark:text-white text-sm font-medium appearance-none"
                                        >
                                            <option value="Dhaka" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Dhaka</option>
                                            <option value="Chattogram" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Chattogram</option>
                                            <option value="Khulna" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Khulna</option>
                                            <option value="Rajshahi" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Rajshahi</option>
                                            <option value="Sylhet" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Sylhet</option>
                                            <option value="Barishal" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Barishal</option>
                                            <option value="Rangpur" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Rangpur</option>
                                            <option value="Mymensingh" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Mymensingh</option>
                                            <option value="Cumilla" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Cumilla</option>
                                            <option value="Narayanganj" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Narayanganj</option>
                                            <option value="Gazipur" className="text-forest bg-white dark:bg-background-dark dark:text-cream">Gazipur</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-forest/60 dark:text-white/60">
                                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2 md:col-span-2">
                                    <label htmlFor="addressLine" className="text-sm font-semibold text-forest dark:text-cream">
                                        Address (Street & Apartment) <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="addressLine"
                                        placeholder="123 Eco Way, Apt 4B"
                                        value={address.addressLine}
                                        onChange={handleChange}
                                        required
                                        rows={3}
                                        className="w-full px-4 py-3 rounded-xl border bg-white dark:bg-white/5 border-forest/10 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-forest dark:text-white text-sm font-medium resize-none placeholder:text-gray-400 dark:placeholder:text-white/30"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <Input
                                        id="zipCode"
                                        label="ZIP / Postal Code"
                                        placeholder="1205"
                                        value={address.zipCode}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex items-center justify-between border-t border-forest/10 dark:border-white/10">
                                <p className="text-sm font-medium">
                                    {saveSuccess ? (
                                        <span className="text-green-600 dark:text-green-400">Address saved successfully!</span>
                                    ) : (
                                        <span className="text-forest/60 dark:text-white/40">These details will be used at checkout.</span>
                                    )}
                                </p>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    isLoading={isSaving}
                                    className="min-w-[120px]"
                                >
                                    Save Changes
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </SectionWrapper>
        </main>
    );
}
