import React from 'react';
import Link from 'next/link';
import Icon from '@/components/icon/Icon';

const styles = {
    card: "group bg-white dark:bg-white/5 rounded-3xl overflow-hidden shadow-sm border border-forest/10 dark:border-white/10 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full",
    imageContainer: "relative aspect-[16/10] overflow-hidden bg-forest/5 dark:bg-white/5 block",
    image: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
    category: "absolute top-4 left-4 bg-white/90 dark:bg-background-dark/90 backdrop-blur-sm text-forest dark:text-cream text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full",
    contentWrapper: "p-6 md:p-8 flex flex-col flex-grow",
    meta: "flex items-center gap-4 text-sm text-forest/60 dark:text-cream/60 mb-4",
    title: "text-xl md:text-2xl font-bold text-forest dark:text-cream mb-3 line-clamp-2 group-hover:text-primary transition-colors",
    excerpt: "text-forest/70 dark:text-cream/70 mb-6 line-clamp-3 text-sm md:text-base flex-grow",
    footer: "mt-auto pt-6 border-t border-forest/10 dark:border-white/10 flex items-center justify-between",
    author: "flex items-center gap-3",
    authorImage: "w-8 h-8 rounded-full object-cover bg-forest/10 dark:bg-white/10 overflow-hidden",
    authorName: "text-sm font-medium text-forest dark:text-cream",
    readMore: "flex items-center gap-1 text-sm font-bold text-primary group-hover:gap-2 transition-all"
};

export default function BlogCard({ post }) {
    return (
        <article className={styles.card}>
            <Link href={`/blog/${post.slug || '#'}`} className={styles.imageContainer}>
                <img src={post.image} alt={post.title} className={styles.image} />
                <span className={styles.category}>{post.category}</span>
            </Link>

            <div className={styles.contentWrapper}>
                <div className={styles.meta}>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime} min read</span>
                </div>

                <Link href={`/blog/${post.slug || '#'}`}>
                    <h3 className={styles.title}>{post.title}</h3>
                </Link>

                <p className={styles.excerpt}>{post.excerpt}</p>

                <div className={styles.footer}>
                    <div className={styles.author}>
                        <div className={styles.authorImage}>
                            {post.authorImage && <img src={post.authorImage} alt={post.author} className="w-full h-full object-cover" />}
                        </div>
                        <span className={styles.authorName}>{post.author}</span>
                    </div>
                    <Link href={`/blog/${post.slug || '#'}`} className={styles.readMore}>
                        Read More <Icon name="ChevronRight" className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </article>
    );
}
