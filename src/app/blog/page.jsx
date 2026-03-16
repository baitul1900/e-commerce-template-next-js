'use client';

import React from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import BlogCard from './_components/BlogCard';

// Dummy blog data
const MOCK_POSTS = [
    {
        id: 1,
        slug: 'guide-to-indoor-plants',
        title: 'The Ultimate Guide to Thriving Indoor Plants',
        excerpt: 'Discover the secrets to keeping your indoor jungle alive and vibrant. From watering schedules to the perfect lighting conditions, we cover everything you need to know.',
        category: 'Plant Care',
        date: 'Oct 24, 2024',
        readTime: 5,
        image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=600&auto=format&fit=crop',
        author: 'Emma Green',
        authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
    },
    {
        id: 2,
        slug: 'sustainable-living-tips',
        title: 'Simple Swaps for a More Sustainable Lifestyle',
        excerpt: 'Small changes can make a big impact. Learn how everyday choices in your home and routine can contribute to a healthier planet.',
        category: 'Sustainability',
        date: 'Oct 18, 2024',
        readTime: 4,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop',
        author: 'David Eco',
        authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
    },
    {
        id: 3,
        slug: 'benefits-of-organic-skincare',
        title: 'Why You Should Switch to Organic Skincare',
        excerpt: 'Your skin absorbs what you put on it. Dive into the incredible benefits of using natural, organic ingredients for your daily skincare routine.',
        category: 'Wellness',
        date: 'Oct 12, 2024',
        readTime: 6,
        image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop',
        author: 'Sarah Bloom',
        authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
    }
];

const styles = {
    main: "min-h-screen bg-background-light dark:bg-background-dark pt-24 pb-16",
    header: "text-center max-w-2xl mx-auto mb-16",
    title: "text-4xl md:text-5xl font-bold text-forest dark:text-cream mb-4",
    subtitle: "text-lg text-forest/70 dark:text-cream/70",
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
};

export default function BlogPage() {
    return (
        <main className={styles.main}>
            <SectionWrapper>
                <div className={styles.header}>
                    <h1 className={styles.title}>The Verdant Journal</h1>
                    <p className={styles.subtitle}>Stories, tips, and insights on sustainable living, plant care, and holistic wellness.</p>
                </div>

                <div className={styles.grid}>
                    {MOCK_POSTS.map(post => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>
            </SectionWrapper>
        </main>
    );
}
