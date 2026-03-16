'use client';

import React from 'react';
import OfferHero from './_components/OfferHero';
import OfferGrid from './_components/OfferGrid';

export default function OffersPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <OfferHero />
            <OfferGrid />
        </div>
    );
}
