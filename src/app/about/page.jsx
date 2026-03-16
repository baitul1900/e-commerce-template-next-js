'use client';

import React from 'react';
import AboutHero from './_components/AboutHero';
import MissionSection from './_components/MissionSection';
import ValuesSection from './_components/ValuesSection';
import StatsSection from './_components/StatsSection';
import AboutCTA from './_components/AboutCTA';

export default function AboutPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <AboutHero />
            <MissionSection />
            <ValuesSection />
            <StatsSection />
            <AboutCTA />
        </div>
    );
}
