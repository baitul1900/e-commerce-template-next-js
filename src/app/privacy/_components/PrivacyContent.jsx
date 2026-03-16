'use client';

import React from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';

const styles = {
    wrapper: "py-20 md:py-32",
    container: "max-w-4xl mx-auto prose dark:prose-invert prose-forest prose-headings:text-forest dark:prose-headings:text-white prose-p:text-forest/70 dark:prose-p:text-cream/70 prose-li:text-forest/70 dark:prose-li:text-cream/70",
    section: "mb-12",
    title: "text-2xl font-bold mb-6 text-forest dark:text-white border-l-4 border-primary pl-4",
    text: "text-base leading-relaxed mb-6",
    list: "list-disc pl-6 space-y-3 mb-6"
};

export default function PrivacyContent() {
    return (
        <SectionWrapper className={styles.wrapper}>
            <div className={styles.container}>
                <div className={styles.section}>
                    <h2 className={styles.title}>1. Introduction</h2>
                    <p className={styles.text}>
                        Welcome to Verdant. We are committed to protecting your personal data and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>2. Information We Collect</h2>
                    <p className={styles.text}>
                        We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products, participate in activities on the website, or otherwise when you contact us.
                    </p>
                    <ul className={styles.list}>
                        <li>Personal Information provided by you (Name, email address, address).</li>
                        <li>Payment Data (Credit card numbers, security codes) - processed by secure third-party gateways.</li>
                        <li>Social Media Login Data (If you choose to register through social accounts).</li>
                    </ul>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>3. How We Use Your Information</h2>
                    <p className={styles.text}>
                        We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
                    </p>
                    <ul className={styles.list}>
                        <li>To facilitate account creation and logon process.</li>
                        <li>To post testimonials with your consent.</li>
                        <li>To request feedback and contact you about your use of our website.</li>
                        <li>To protect our website and services.</li>
                    </ul>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>4. Cookies and Tracking</h2>
                    <p className={styles.text}>
                        We may use cookies and similar tracking technologies (like web beacons and pixels) to access or store information. Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Policy.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>5. Data Security</h2>
                    <p className={styles.text}>
                        We aim to protect your personal information through a system of organizational and technical security measures. We have implemented appropriate internal security measures designed to protect the security of any personal information we process.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>6. Contact Us</h2>
                    <p className={styles.text}>
                        If you have questions or comments about this policy, you may email us at privacy@verdant.com or by post to our office address.
                    </p>
                </div>
            </div>
        </SectionWrapper>
    );
}
