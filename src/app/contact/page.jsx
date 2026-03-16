'use client';

import React from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import ContactHero from './_components/ContactHero';
import ContactForm from './_components/ContactForm';
import ContactInfo from './_components/ContactInfo';

export default function ContactPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <ContactHero />

            <SectionWrapper className="py-20 md:py-32 -mt-20 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-7">
                        <ContactForm />
                    </div>

                    {/* Right Column: Info */}
                    <div className="lg:col-span-5 h-full">
                        <ContactInfo />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
