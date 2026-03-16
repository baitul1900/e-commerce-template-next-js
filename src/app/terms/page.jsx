'use client';

import React from 'react';
import TermsHero from './_components/TermsHero';
import TermsContent from './_components/TermsContent';

export default function TermsPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <TermsHero />
            <TermsContent />
        </div>
    );
}
