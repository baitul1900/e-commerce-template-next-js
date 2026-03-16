'use client';

import React from 'react';
import FAQHero from './_components/FAQHero';
import FAQAccordion from './_components/FAQAccordion';

export default function FAQPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <FAQHero />
            <FAQAccordion />
        </div>
    );
}
