'use client';

import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const styles = {
    wrapper: "space-y-8 h-full",
    infoCard: {
        wrapper: "bg-primary/5 dark:bg-primary/10 p-8 rounded-3xl border border-primary/10 h-full flex flex-col justify-between",
        title: "text-2xl font-bold text-forest dark:text-white mb-8",
        list: "space-y-6 flex-grow",
        item: "flex items-start gap-4",
        iconWrapper: "w-10 h-10 bg-white dark:bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 text-primary shadow-sm",
        label: "text-sm font-bold text-forest/50 dark:text-white/50 uppercase tracking-wider mb-1",
        value: "text-lg font-medium text-forest dark:text-white",
        social: {
            wrapper: "mt-12 pt-8 border-t border-forest/5 dark:border-white/5",
            title: "text-sm font-bold text-forest/50 dark:text-white/50 uppercase tracking-wider mb-4",
            icons: "flex gap-3",
            iconBtn: "w-10 h-10 bg-white dark:bg-white/10 rounded-full flex items-center justify-center text-forest/60 dark:text-white/60 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:scale-110"
        }
    }
};

export default function ContactInfo() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.infoCard.wrapper}>
                <div>
                    <h2 className={styles.infoCard.title}>Contact Information</h2>
                    <div className={styles.infoCard.list}>
                        <div className={styles.infoCard.item}>
                            <div className={styles.infoCard.iconWrapper}>
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className={styles.infoCard.label}>Email Us</p>
                                <a href="mailto:support@example.com" className="hover:text-primary transition-colors">
                                    <p className={styles.infoCard.value}>support@example.com</p>
                                </a>
                            </div>
                        </div>
                        <div className={styles.infoCard.item}>
                            <div className={styles.infoCard.iconWrapper}>
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className={styles.infoCard.label}>Call Us</p>
                                <a href="tel:+1234567890" className="hover:text-primary transition-colors">
                                    <p className={styles.infoCard.value}>+1 (234) 567-890</p>
                                </a>
                            </div>
                        </div>
                        <div className={styles.infoCard.item}>
                            <div className={styles.infoCard.iconWrapper}>
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className={styles.infoCard.label}>Visit Us</p>
                                <p className={styles.infoCard.value}>
                                    123 Commerce St, Suite 100<br />
                                    New York, NY 10001
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.infoCard.social.wrapper}>
                    <p className={styles.infoCard.social.title}>Follow Us</p>
                    <div className={styles.infoCard.social.icons}>
                        <a href="#" className={styles.infoCard.social.iconBtn} aria-label="Facebook">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className={styles.infoCard.social.iconBtn} aria-label="Twitter">
                            <Twitter size={18} />
                        </a>
                        <a href="#" className={styles.infoCard.social.iconBtn} aria-label="Instagram">
                            <Instagram size={18} />
                        </a>
                        <a href="#" className={styles.infoCard.social.iconBtn} aria-label="LinkedIn">
                            <Linkedin size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
