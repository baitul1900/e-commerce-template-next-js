import React from 'react';
import { X, Printer } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function InvoiceModal({ isOpen, onClose, order }) {
    if (!isOpen || !order) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-background-dark rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-forest/10 dark:border-white/10 flex flex-col">
                {/* Header */}
                <div className="sticky top-0 z-10 bg-white dark:bg-background-dark border-b border-forest/10 dark:border-white/10 px-6 py-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-forest dark:text-cream">Invoice</h2>
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="sm" onClick={handlePrint} className="hidden sm:flex items-center gap-2">
                            <Printer className="w-4 h-4" />
                            Print
                        </Button>
                        <button onClick={onClose} className="p-2 text-forest/60 hover:text-forest dark:text-cream/60 dark:hover:text-cream transition-colors rounded-full hover:bg-forest/5 dark:hover:bg-white/5">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 space-y-8 print:p-0 print:space-y-6">
                    {/* Company & Order Info */}
                    <div className="flex flex-col sm:flex-row justify-between gap-6 print:flex-row print:gap-6">
                        <div>
                            <h1 className="text-2xl font-bold text-primary mb-1">Verdant</h1>
                            <p className="text-sm text-forest/60 dark:text-cream/60 print:text-forest">123 Eco Way, Seattle, WA 98101</p>
                            <p className="text-sm text-forest/60 dark:text-cream/60 print:text-forest">support@verdant.com</p>
                        </div>
                        <div className="sm:text-right print:text-right">
                            <h3 className="text-lg font-bold text-forest dark:text-cream mb-1 print:text-forest">INVOICE</h3>
                            <p className="text-sm font-medium text-forest dark:text-cream print:text-forest">{order.id}</p>
                            <p className="text-sm text-forest/60 dark:text-cream/60 print:text-forest">Date: {order.date}</p>
                            <p className="text-sm text-forest/60 dark:text-cream/60 print:text-forest">Status: <span className="capitalize">{order.status}</span></p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-forest/5 dark:border-white/5 print:grid-cols-2 print:border-forest/20">
                        <div>
                            <p className="text-xs font-semibold text-forest/40 dark:text-cream/40 uppercase tracking-wider mb-2 print:text-forest/60">Billed To</p>
                            <p className="text-sm font-medium text-forest dark:text-cream print:text-forest">John Doe</p>
                            <p className="text-sm text-forest/60 dark:text-cream/60 print:text-forest">456 Nature Blvd, Apt 2B</p>
                            <p className="text-sm text-forest/60 dark:text-cream/60 print:text-forest">Portland, OR 97201</p>
                            <p className="text-sm text-forest/60 dark:text-cream/60 print:text-forest">United States</p>
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="border border-forest/10 dark:border-white/10 rounded-xl overflow-hidden print:border-forest/20 print:border">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-forest/5 dark:bg-white/5 print:bg-forest/5 text-xs uppercase text-forest/60 dark:text-cream/60 print:text-forest/80">
                                <tr>
                                    <th className="px-4 py-3 font-semibold">Item</th>
                                    <th className="px-4 py-3 font-semibold text-center w-20">Qty</th>
                                    <th className="px-4 py-3 font-semibold text-right w-24">Price</th>
                                    <th className="px-4 py-3 font-semibold text-right w-24">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-forest/10 dark:divide-white/10 print:divide-forest/20 text-sm">
                                {order.items.map((item, idx) => (
                                    <tr key={idx} className="bg-white dark:bg-transparent print:bg-white">
                                        <td className="px-4 py-3 text-forest dark:text-cream print:text-forest font-medium">{item.name}</td>
                                        <td className="px-4 py-3 text-forest/80 dark:text-cream/80 print:text-forest/80 text-center">{item.quantity}</td>
                                        <td className="px-4 py-3 text-forest/80 dark:text-cream/80 print:text-forest/80 text-right">${item.price.toFixed(2)}</td>
                                        <td className="px-4 py-3 text-forest font-medium dark:text-cream print:text-forest font-medium text-right">${(item.quantity * item.price).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Totals */}
                    <div className="flex justify-end pt-4 border-t border-forest/5 dark:border-white/5 print:border-forest/20">
                        <div className="w-full sm:w-1/2 md:w-1/3 print:w-1/2">
                            <div className="flex justify-between py-2 text-sm">
                                <span className="text-forest/60 dark:text-cream/60 print:text-forest/80">Subtotal</span>
                                <span className="text-forest dark:text-cream print:text-forest font-medium">${order.total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between py-2 text-sm">
                                <span className="text-forest/60 dark:text-cream/60 print:text-forest/80">Shipping</span>
                                <span className="text-forest dark:text-cream print:text-forest font-medium">$0.00</span>
                            </div>
                            <div className="flex justify-between py-2 text-sm">
                                <span className="text-forest/60 dark:text-cream/60 print:text-forest/80">Tax</span>
                                <span className="text-forest dark:text-cream print:text-forest font-medium">$0.00</span>
                            </div>
                            <div className="flex justify-between py-2 text-sm border-t border-forest/10 dark:border-white/10 print:border-forest/20 mt-2 font-bold text-lg">
                                <span className="text-forest dark:text-cream print:text-forest">Total</span>
                                <span className="text-primary print:text-forest">${order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Print Button */}
                <div className="sm:hidden border-t border-forest/10 dark:border-white/10 p-4 bg-forest/5 dark:bg-white/5 print:hidden">
                    <Button variant="primary" className="w-full" onClick={handlePrint}>
                        Print Invoice
                    </Button>
                </div>
            </div>
        </div>
    );
}
