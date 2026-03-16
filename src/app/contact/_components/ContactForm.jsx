'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Send } from 'lucide-react';

const styles = {
    form: {
        wrapper: "bg-white dark:bg-white/5 p-8 rounded-3xl border border-forest/5 dark:border-white/5 shadow-sm",
        title: "text-2xl font-bold text-forest dark:text-white mb-6",
        grid: "space-y-4",
        textareaWrapper: "flex flex-col gap-2",
        label: "text-sm font-bold text-forest/80 dark:text-white/80 ml-1",
        textarea: "w-full px-4 py-3 bg-forest/5 dark:bg-white/5 border border-forest/10 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm text-forest dark:text-white placeholder:text-forest/40 dark:placeholder:text-white/30 resize-y min-h-[150px]",
        button: "w-full mt-4"
    }
};

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Add submission logic here
    };

    return (
        <div className={styles.form.wrapper}>
            <h2 className={styles.form.title}>Send us a Message</h2>
            <form onSubmit={handleSubmit} className={styles.form.grid}>
                <Input
                    label="Full Name"
                    placeholder="John Doe"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <Input
                    label="Email Address"
                    placeholder="john@example.com"
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <Input
                    label="Subject"
                    placeholder="How can we help?"
                    required
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                />
                <div className={styles.form.textareaWrapper}>
                    <label className={styles.form.label}>Message *</label>
                    <textarea
                        name="message"
                        placeholder="Type your message here..."
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className={styles.form.textarea}
                    ></textarea>
                </div>
                <Button
                    type="submit"
                    className={styles.form.button}
                    rightIcon={Send}
                >
                    Send Message
                </Button>
            </form>
        </div>
    );
}
