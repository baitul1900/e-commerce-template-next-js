'use client';

import React, { useState } from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import { ChevronDown, ChevronUp } from 'lucide-react';

const styles = {
    wrapper: "py-20 md:py-32",
    container: "max-w-4xl mx-auto",
    categoryWrapper: "mb-16",
    categoryTitle: "text-2xl font-bold text-forest dark:text-white mb-8 border-l-4 border-primary pl-4",
    item: {
        wrapper: "border-b border-forest/10 dark:border-cream/10 last:border-0",
        button: "w-full py-6 flex items-center justify-between text-left group",
        question: "text-lg font-bold text-forest dark:text-cream group-hover:text-primary transition-colors",
        icon: "text-forest/40 dark:text-cream/40 group-hover:text-primary transition-colors",
        content: "overflow-hidden transition-all duration-300",
        answer: "pb-6 text-forest/70 dark:text-cream/70 leading-relaxed"
    }
};

const FAQ_DATA = [
    {
        category: "General",
        questions: [
            {
                q: "What makes your products organic?",
                a: "Our products are sourced from certified organic farms that use sustainable farming practices without synthetic pesticides or fertilizers. We prioritize purity and environmental health."
            },
            {
                q: "Are your products cruelty-free?",
                a: "Yes, absolutely! We are committed to ethical practices and none of our products or ingredients are tested on animals."
            }
        ]
    },
    {
        category: "Shipping & Returns",
        questions: [
            {
                q: "How long does shipping take?",
                a: "Standard shipping typically takes 3-5 business days. Express shipping options are available at checkout if you need your items sooner."
            },
            {
                q: "What is your return policy?",
                a: "We offer a 30-day money-back guarantee. If you're not satisfied with your purchase, you can return it within 30 days for a full refund or exchange."
            }
        ]
    },
    {
        category: "Orders & Payment",
        questions: [
            {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, PayPal, and SSLCommerz for secure local payments."
            },
            {
                q: "Can I track my order?",
                a: "Yes, once your order ships, you'll receive an email with a tracking number and a link to track your package's progress."
            }
        ]
    }
];

function FAQItem({ question, answer }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.item.wrapper}>
            <button
                className={styles.item.button}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={styles.item.question}>{question}</span>
                <span className={styles.item.icon}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
            </button>
            <div
                className={`${styles.item.content} ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className={styles.item.answer}>
                    {answer}
                </div>
            </div>
        </div>
    );
}

export default function FAQAccordion() {
    return (
        <SectionWrapper className={styles.wrapper}>
            <div className={styles.container}>
                {FAQ_DATA.map((cat, idx) => (
                    <div key={idx} className={styles.categoryWrapper}>
                        <h2 className={styles.categoryTitle}>{cat.category}</h2>
                        <div className="space-y-2">
                            {cat.questions.map((q, qIdx) => (
                                <FAQItem key={qIdx} question={q.q} answer={q.a} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
}
