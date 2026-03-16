'use client';

import React from 'react';
import PrivacyHero from './_components/PrivacyHero';
import PrivacyContent from './_components/PrivacyContent';

export default function PrivacyPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <PrivacyHero />
            <PrivacyContent />
        </div>
    );
}
