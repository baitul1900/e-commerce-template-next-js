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

export default function TermsContent() {
    return (
        <SectionWrapper className={styles.wrapper}>
            <div className={styles.container}>
                <div className={styles.section}>
                    <h2 className={styles.title}>1. Agreement to Terms</h2>
                    <p className={styles.text}>
                        By accessing our website, you agree to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>2. Use License</h2>
                    <p className={styles.text}>
                        Permission is granted to temporarily download one copy of the materials (information or software) on Verdant's website for personal, non-commercial transitory viewing only.
                    </p>
                    <ul className={styles.list}>
                        <li>Modify or copy the materials.</li>
                        <li>Use the materials for any commercial purpose.</li>
                        <li>Attempt to decompile or reverse engineer any software contained on the website.</li>
                        <li>Remove any copyright or other proprietary notations from the materials.</li>
                    </ul>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>3. Disclaimer</h2>
                    <p className={styles.text}>
                        The materials on Verdant's website are provided on an 'as is' basis. Verdant makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>4. Limitations</h2>
                    <p className={styles.text}>
                        In no event shall Verdant or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Verdant's website.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>5. Accuracy of Materials</h2>
                    <p className={styles.text}>
                        The materials appearing on Verdant's website could include technical, typographical, or photographic errors. Verdant does not warrant that any of the materials on its website are accurate, complete or current. We may make changes to the materials contained on its website at any time without notice.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.title}>6. Governing Law</h2>
                    <p className={styles.text}>
                        These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
                    </p>
                </div>
            </div>
        </SectionWrapper>
    );
}
