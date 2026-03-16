
'use client';

import React, { useState, useEffect } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import Button from '../ui/Button';
import { useCart } from '@/context/CartContext';

export default function ProductVariantDrawer({ product, isOpen, onClose }) {
    const { addToCart } = useCart();
    const [selectedVariants, setSelectedVariants] = useState({});
    const [quantity, setQuantity] = useState(1);
    const [animateIn, setAnimateIn] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setAnimateIn(true);
            // Reset state when opening
            const initialVariants = {};
            if (product.variants) {
                product.variants.forEach(variant => {
                    initialVariants[variant.type] = variant.options[0];
                });
            }
            setSelectedVariants(initialVariants);
            setQuantity(1);
        } else {
            const timer = setTimeout(() => setAnimateIn(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen, product]);

    if (!isOpen && !animateIn) return null;

    const handleVariantChange = (type, value) => {
        setSelectedVariants(prev => ({
            ...prev,
            [type]: value
        }));
    };

    const handleAddToCart = () => {
        addToCart(product, quantity, selectedVariants);
        onClose();
    };

    const handleQuantityChange = (delta) => {
        setQuantity(prev => Math.max(1, prev + delta));
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={`relative w-full max-w-md bg-white dark:bg-forest h-full shadow-2xl flex flex-col transition-transform duration-300 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-forest/10 dark:border-cream/10">
                    <h2 className="text-lg font-bold text-forest dark:text-cream">Select Options</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-forest/5 dark:hover:bg-cream/10 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5 text-forest dark:text-cream" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {/* Product Preview */}
                    <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-cream/20">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="font-semibold text-forest dark:text-cream">{product.name}</h3>
                            <p className="text-primary font-bold mt-1">${product.price.toFixed(2)}</p>
                        </div>
                    </div>

                    {/* Variants */}
                    {product.variants?.map((variant) => (
                        <div key={variant.type} className="space-y-3">
                            <label className="text-sm font-medium text-forest dark:text-cream block">
                                {variant.type}: <span className="text-primary">{selectedVariants[variant.type]}</span>
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {variant.options.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => handleVariantChange(variant.type, option)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${selectedVariants[variant.type] === option
                                                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105'
                                                : 'bg-transparent text-forest dark:text-cream border-forest/10 dark:border-cream/10 hover:border-primary/50'
                                            }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Quantity */}
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-forest dark:text-cream block">Quantity</label>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center border border-forest/10 dark:border-cream/10 rounded-lg p-1">
                                <button
                                    onClick={() => handleQuantityChange(-1)}
                                    className="p-2 hover:bg-forest/5 dark:hover:bg-cream/10 rounded-md disabled:opacity-50"
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="w-4 h-4 text-forest dark:text-cream" />
                                </button>
                                <span className="w-12 text-center font-bold text-forest dark:text-cream">{quantity}</span>
                                <button
                                    onClick={() => handleQuantityChange(1)}
                                    className="p-2 hover:bg-forest/5 dark:hover:bg-cream/10 rounded-md"
                                >
                                    <Plus className="w-4 h-4 text-forest dark:text-cream" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-forest/10 dark:border-cream/10 bg-white/50 dark:bg-forest/50 backdrop-blur-sm">
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={handleAddToCart}
                        className="shadow-xl shadow-primary/20"
                    >
                        Add to Cart - ${(product.price * quantity).toFixed(2)}
                    </Button>
                </div>
            </div>
        </div>
    );
}
