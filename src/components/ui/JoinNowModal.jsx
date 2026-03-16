import React, { useState } from 'react';
import Icon from '../icon/Icon';
import Button from './Button';
import Input from './Input';

export default function JoinNowModal({ isOpen, onClose, onLogin }) {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('email'); // 'email' or 'otp'
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (step === 'email') {
            if (!email) {
                setError('Email is required');
                return;
            }

            // Dummy check as requested
            if (email.toLowerCase() === 'user@email.com') {
                setStep('otp');
            } else {
                setError('Invalid email. Try user@email.com');
            }
        } else if (step === 'otp') {
            if (otp === '12345') {
                onLogin();
                onClose();
                setEmail('');
                setOtp('');
                setStep('email');
            } else {
                setError('Invalid OTP. Try 12345');
            }
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-background-light dark:bg-background-dark w-full max-w-md p-6 rounded-2xl shadow-xl relative animate-in fade-in zoom-in duration-200">
                <button
                    onClick={() => {
                        onClose();
                        setStep('email');
                        setOtp('');
                        setEmail('');
                        setError('');
                    }}
                    className="absolute top-4 right-4 text-forest/60 hover:text-forest dark:text-cream/60 dark:hover:text-cream transition-colors"
                >
                    <Icon name="X" className="w-5 h-5" />
                </button>

                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-forest dark:text-cream mb-2">
                        {step === 'email' ? 'Join Verdant' : 'Enter OTP'}
                    </h2>
                    <p className="text-primary/80 dark:text-primary/70 text-sm">
                        {step === 'email' ? 'Enter your email to continue' : `We've sent a code to ${email}`}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {step === 'email' ? (
                        <div>
                            <Input
                                type="email"
                                placeholder="user@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full"
                            />
                            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                        </div>
                    ) : (
                        <div>
                            <Input
                                type="text"
                                placeholder="12345"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full text-center tracking-widest"
                                maxLength={5}
                            />
                            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                        </div>
                    )}

                    <Button type="submit" variant="primary" className="w-full h-11">
                        {step === 'email' ? 'Continue' : 'Verify'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
