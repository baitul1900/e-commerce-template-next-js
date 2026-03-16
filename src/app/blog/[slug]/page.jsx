import React from 'react';
import Link from 'next/link';
import Icon from '@/components/icon/Icon';
import SectionWrapper from '@/components/layout/SectionWrapper';
import { notFound } from 'next/navigation';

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
        heroImage: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=1200&auto=format&fit=crop',
        author: 'Emma Green',
        authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop',
        content: `
            <p>Bringing nature indoors is more than just a decor trend; it's a lifestyle choice that reconnects us with the earth. Whether you're a seasoned plant parent or a complete beginner, creating an indoor jungle can seem daunting. But fear not! With the right knowledge, anyone can cultivate a thriving green oasis.</p>
            
            <h2>Understanding Light Requirements</h2>
            <p>The single most important factor for plant health is light. Before bringing a plant home, assess the light levels in your space:</p>
            <ul>
                <li><strong>Direct Sunrise/Sunset:</strong> Perfect for succulents, cacti, and flowering plants like hibiscus.</li>
                <li><strong>Bright Indirect Light:</strong> The "sweet spot" for most tropicals. Think bright rooms where the sun doesn't shine directly on the leaves. Monastera, Philodendrons, and Ficus thrive here.</li>
                <li><strong>Low Light:</strong> Ideal for north-facing windows or rooms with small windows. Snake plants, ZZ plants, and Pothos are your best friends here.</li>
            </ul>

            <h2>The Art of Watering</h2>
            <p>Overwatering is the number one killer of houseplants. The "poke test" is your secret weapon: simply stick your finger an inch into the soil. If it's dry, it's time to water; if it's moist, wait a few days.</p>
            
            <blockquote>"A plant is a living being. It needs attention, care, and a little bit of love to truly flourish."</blockquote>

            <h2>Soil and Nutrition</h2>
            <p>Most plants come in a standard peat-based potting mix, which is often too moisture-retentive for indoor environments. Consider repotting after a few weeks into an airy mix that includes perlite, orchid bark, and worm castings.</p>

            <p>Remember, plant care is a journey. You will make mistakes, and you will learn from them. The joy comes from observing the subtle changes—a new leaf unfurling, a root securing itself, a sudden burst of blooms. Happy planting!</p>
        `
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
        heroImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop',
        author: 'David Eco',
        authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
        content: `
            <p>The concept of "sustainable living" can feel overwhelming. It often conjures images of living entirely off the grid or producing zero waste. But true sustainability is about making conscious, incremental changes that fit realistically into your life.</p>
            
            <h2>Kitchen Swaps</h2>
            <p>The kitchen is one of the easiest places to start reducing waste:</p>
            <ul>
                <li><strong>Paper Towels -> Swedish Dishcloths:</strong> These reusable, compostable cloths can replace dozens of rolls of paper towels.</li>
                <li><strong>Plastic Wrap -> Beeswax Wraps:</strong> Use these moldable wraps to cover bowls or wrap half-eaten veggies.</li>
                <li><strong>Plastic Sponges -> Loofah Sponges:</strong> Natural loofahs are completely biodegradable and clean just as effectively.</li>
            </ul>

            <h2>Bathroom Routine</h2>
            <p>Swap out plastic bottles for solid bars. Shampoo, conditioner, and body wash bars not only eliminate plastic packaging but also last significantly longer than their liquid counterparts.</p>

            <p>Start small. Pick one area of your life to transition. When that becomes a habit, move on to the next. Sustainability is a practice, not a destination.</p>
        `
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
        heroImage: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1200&auto=format&fit=crop',
        author: 'Sarah Bloom',
        authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
        content: `
            <p>The beauty industry is filled with complex chemical formulas promising miraculous results. But as we become more conscious of what we put <i>in</i> our bodies, it's equally important to consider what we put <i>on</i> them.</p>
            
            <h2>The Science of Absorption</h2>
            <p>Our skin is our largest organ, and it's highly porous. Many of the synthetic chemicals found in conventional skincare—like parabens, phthalates, and synthetic fragrances—can penetrate the skin barrier and enter the bloodstream.</p>

            <h2>Nature's Potency</h2>
            <p>Organic skincare relies on ingredients grown without synthetic fertilizers or pesticides. Plants grown organically often have higher levels of antioxidants, vitamins, and minerals, as they must develop robust natural defenses to survive.</p>
            <ul>
                <li><strong>Rosehip Oil:</strong> Rich in Vitamin A and C, promoting cellular turnover and brightness.</li>
                <li><strong>Aloe Vera:</strong> A powerful soothing agent filled with enzymes and amino acids.</li>
                <li><strong>Shea Butter:</strong> Deeply moisturizing without clogging pores.</li>
            </ul>

            <p>Switching to organic skincare isn't just a trend; it's a commitment to your long-term health and the health of the environment.</p>
        `
    }
];

const styles = {
    main: "min-h-screen bg-background-light dark:bg-background-dark pb-16 pt-6 -mt-[80px]", // Account for navbar
    heroSection: "relative w-full h-[50vh] min-h-[400px] max-h-[600px] bg-forest/10 dark:bg-white/5",
    heroImage: "w-full h-full object-cover",
    heroOverlay: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent",
    heroContent: "absolute bottom-0 left-0 w-full p-8 md:p-16 text-white",
    categoryBadge: "inline-block bg-primary text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-6",
    title: "text-3xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl leading-tight text-white",
    metaContainer: "flex flex-wrap items-center gap-6 text-white/80 text-sm font-medium",
    metaItem: "flex items-center gap-2",
    authorImage: "w-10 h-10 rounded-full object-cover border-2 border-white/20",

    contentContainer: "max-w-[1480px] mx-auto px-6 mt-12 md:mt-16",
    backLink: "inline-flex items-center gap-2 text-forest/60 dark:text-cream/60 hover:text-primary dark:hover:text-primary font-medium tracking-wide mb-12 transition-colors",
    articleText: "prose prose-lg dark:prose-invert prose-headings:text-forest dark:prose-headings:text-cream prose-a:text-primary hover:prose-a:text-primary/80 prose-blockquote:border-l-primary prose-blockquote:bg-primary/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-forest dark:prose-blockquote:text-cream prose-img:rounded-2xl max-w-none text-forest/80 dark:text-cream/80",

    shareSection: "mt-16 pt-8 border-t border-forest/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6",
    shareText: "text-forest dark:text-cream font-bold",
    socialContainer: "flex items-center gap-3",
    socialIcon: "w-10 h-10 rounded-full bg-forest/5 dark:bg-white/5 flex items-center justify-center text-forest dark:text-cream hover:bg-primary hover:text-white transition-colors cursor-pointer"
};

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = MOCK_POSTS.find(p => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <main className={styles.main}>
            {/* Hero Banner Area */}
            <div className={styles.heroSection}>
                <img src={post.heroImage || post.image} alt={post.title} className={styles.heroImage} />
                <div className={styles.heroOverlay} />
                <div className={styles.heroContent}>
                    <SectionWrapper className="!py-0">
                        <span className={styles.categoryBadge}>{post.category}</span>
                        <h1 className={styles.title}>{post.title}</h1>
                        <div className={styles.metaContainer}>
                            <div className={styles.metaItem}>
                                <img src={post.authorImage} alt={post.author} className={styles.authorImage} />
                                <span>{post.author}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <Icon name="CalendarDays" className="w-4 h-4" />
                                <span>{post.date}</span>
                            </div>
                            <div className={styles.metaItem}>
                                <Icon name="Clock" className="w-4 h-4" />
                                <span>{post.readTime} min read</span>
                            </div>
                        </div>
                    </SectionWrapper>
                </div>
            </div>

            {/* Article Content */}
            <div className={styles.contentContainer}>
                <Link href="/blog" className={styles.backLink}>
                    <Icon name="ArrowLeft" className="w-4 h-4" />
                    Back to all articles
                </Link>

                <article
                    className={styles.articleText}
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Share Section */}
                <div className={styles.shareSection}>
                    <span className={styles.shareText}>Share this article:</span>
                    <div className={styles.socialContainer}>
                        <div className={styles.socialIcon}><Icon name="Facebook" className="w-4 h-4" /></div>
                        <div className={styles.socialIcon}><Icon name="Twitter" className="w-4 h-4" /></div>
                        <div className={styles.socialIcon}><Icon name="Linkedin" className="w-4 h-4" /></div>
                        <div className={styles.socialIcon}><Icon name="Share2" className="w-4 h-4" /></div>
                    </div>
                </div>
            </div>
        </main>
    );
}
