'use client';

import React from 'react';
import ShippingHero from './_components/ShippingHero';
import ShippingContent from './_components/ShippingContent';

export default function ShippingReturnsPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <ShippingHero />
            <ShippingContent />
        </div>
    );
}
