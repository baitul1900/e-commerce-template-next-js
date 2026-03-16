'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/icon/Icon';
import SectionWrapper from '@/components/layout/SectionWrapper';
import BlogCard from '@/app/blog/_components/BlogCard';

// Dummy blog data
const MOCK_POSTS = [
    {
        id: 1,
        slug: 'guide-to-indoor-plants',
        title: 'The Ultimate Guide to Thriving Indoor Plants',
        excerpt: 'Discover the secrets to keeping your indoor jungle alive and vibrant. From watering schedules to the perfect lighting conditions...',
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
    section: "py-16 md:py-24 bg-white dark:bg-background-dark/50",
    headerWrapper: "flex flex-col sm:flex-row items-center justify-between gap-4 mb-12",
    title: "text-3xl md:text-4xl font-bold text-forest dark:text-cream",
    seeAllLink: "group flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all",
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
};

export default function FeaturedBlog() {
    return (
        <section className={styles.section}>
            <SectionWrapper>
                <div className={styles.headerWrapper}>
                    <h2 className={styles.title}>From The Journal</h2>
                    <Link href="/blog" className={styles.seeAllLink}>
                        See All Posts <Icon name="ArrowRight" className="w-5 h-5" />
                    </Link>
                </div>

                <div className={styles.grid}>
                    {MOCK_POSTS.slice(0, 3).map(post => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>
            </SectionWrapper>
        </section>
    );
}
