'use client';

import React from 'react';
import SectionWrapper from '@/components/layout/SectionWrapper';
import ProductCard from '@/components/home/products/ProductCard';

const styles = {
    wrapper: "py-20 md:py-24",
    grid: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
};

const OFFERS = [
    {
        id: "offer-1",
        name: "Summer Essentials Bundle",
        description: "Get ready for the summer with our curated collection of organic skincare essentials.",
        badge: "30% OFF",
        price: 89.99,
        oldPrice: 129.99,
        image: "https://images.unsplash.com/photo-1556228578-8d8442da5047?q=80&w=2070&auto=format&fit=crop",
        rating: 4.8,
        reviews: 124,
        category: "Bundles"
    },
    {
        id: "offer-2",
        name: "Organic Face Serums",
        description: "Buy any 2 face serums and get the 3rd one absolutely free. Limited time offer.",
        badge: "Buy 2 Get 1",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop",
        rating: 4.9,
        reviews: 85,
        category: "Skincare"
    },
    {
        id: "offer-3",
        name: "Complete Haircare Kit",
        description: "Revitalize your hair with our complete organic haircare kit including shampoo, conditioner, and oil.",
        badge: "$20 OFF",
        price: 59.99,
        oldPrice: 79.99,
        image: "https://images.unsplash.com/photo-1585232351009-31cf0ca46663?q=80&w=1887&auto=format&fit=crop",
        rating: 4.7,
        reviews: 200,
        category: "Haircare"
    },
    {
        id: "offer-4",
        name: "New Customer Special",
        description: "First time here? Enjoy a special welcome discount on your first order with us.",
        badge: "15% OFF",
        price: 25.00,
        oldPrice: 30.00,
        image: "https://images.unsplash.com/photo-1515688594390-b649af70d282?q=80&w=2095&auto=format&fit=crop",
        rating: 5.0,
        reviews: 15,
        category: "Special"
    },
    {
        id: "offer-5",
        name: "Eco-Friendly Packaging Sale",
        description: "Support sustainability! Get discounts on all products with eco-friendly packaging.",
        badge: "20% OFF",
        price: 12.50,
        oldPrice: 15.00,
        image: "https://images.unsplash.com/photo-1542444459-d39fa08b9cdb?q=80&w=2015&auto=format&fit=crop",
        rating: 4.6,
        reviews: 56,
        category: "Sustainable"
    },
    {
        id: "offer-6",
        name: "Gift Sets Collection",
        description: "Perfect for gifting! Save big on our premium gift set collections for your loved ones.",
        badge: "25% OFF",
        price: 99.00,
        oldPrice: 135.00,
        image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1997&auto=format&fit=crop",
        rating: 4.9,
        reviews: 310,
        category: "Gifts"
    }
];

export default function OfferGrid() {
    return (
        <SectionWrapper className={styles.wrapper}>
            <div className={`grid ${styles.grid}`}>
                {OFFERS.map(offer => (
                    <ProductCard key={offer.id} product={offer} />
                ))}
            </div>
        </SectionWrapper>
    );
}
