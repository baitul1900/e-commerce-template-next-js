'use client';

import React from 'react';
import TrackHero from './_components/TrackHero';
import TrackForm from './_components/TrackForm';
import SectionWrapper from '@/components/layout/SectionWrapper';

export default function TrackOrderPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen pb-24">
            <TrackHero />
            <SectionWrapper>
                <TrackForm />
            </SectionWrapper>
        </div>
    );
}
