import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Send, ArrowUpRight, Heart } from 'lucide-react';

const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Twitter, label: 'Twitter / X', href: '#' },
    { icon: Send, label: 'Telegram', href: '#' },
];

const footerLinks = [
    {
        title: 'Shop',
        links: ['New Arrivals', 'Collections', 'Bespoke', 'Accessories'],
    },
    {
        title: 'Company',
        links: ['Our Story', 'Careers', 'Press', 'Stockists'],
    },
    {
        title: 'Support',
        links: ['Shipping', 'Returns', 'Size Guide', 'Contact'],
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 100, damping: 20, delay: i * 0.1 },
    }),
};

export default function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer id="footer" className="relative bg-stone-black overflow-hidden">
            {/* CTA Section */}
            <div className="relative py-24 md:py-32">
                {/* Glowing Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-green/5 rounded-full blur-[150px]" />
                    <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-hot-pink/5 rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <motion.span
                            variants={fadeUp}
                            className="inline-block font-body text-sm text-neon-green uppercase tracking-[0.4em] mb-6"
                        >
                            Join the Movement
                        </motion.span>

                        <motion.h2
                            variants={fadeUp}
                            custom={1}
                            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
                        >
                            Stay{' '}
                            <span className="bg-gradient-to-r from-neon-green via-electric-blue to-hot-pink bg-clip-text text-transparent">
                                Plugged In
                            </span>
                        </motion.h2>

                        <motion.p
                            variants={fadeUp}
                            custom={2}
                            className="mt-6 text-lg text-zinc-400 max-w-xl mx-auto font-body"
                        >
                            Exclusive drops, styling tips, and first access to new collections.
                            No spam, just vibes.
                        </motion.p>

                        {/* Subscribe Form */}
                        <motion.form
                            variants={fadeUp}
                            custom={3}
                            onSubmit={handleSubmit}
                            className="mt-10 flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto"
                        >
                            <div className="relative flex-1 w-full">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    required
                                    className="w-full px-6 py-4 rounded-full bg-stone-dark border border-white/10 text-white placeholder:text-zinc-500 font-body text-sm focus:outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/20 transition-all duration-300"
                                />
                            </div>
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(57,255,20,0.3)' }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto px-8 py-4 rounded-full bg-neon-green text-stone-black font-heading font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-neon-green/90 transition-colors duration-300"
                            >
                                {subscribed ? 'Subscribed ✓' : 'Subscribe'}
                                {!subscribed && <ArrowUpRight size={16} />}
                            </motion.button>
                        </motion.form>
                    </motion.div>
                </div>
            </div>

            {/* Footer Links */}
            <div className="border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                        {/* Brand Column */}
                        <div className="col-span-2 md:col-span-1">
                            <a href="#" className="inline-block mb-4">
                                <span className="font-heading text-2xl font-bold text-white">LANVINS</span>
                                <span className="font-heading text-2xl font-bold text-neon-green ml-1.5">OFC</span>
                            </a>
                            <p className="font-body text-sm text-zinc-500 leading-relaxed mb-6">
                                Where culture meets couture.<br />Lagos · London · The Internet.
                            </p>

                            {/* Social Icons */}
                            <div className="flex items-center gap-3">
                                {socialLinks.map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        whileHover={{ scale: 1.15, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-neon-green hover:border-neon-green/30 transition-colors duration-300"
                                    >
                                        <social.icon size={18} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Link Columns */}
                        {footerLinks.map((group) => (
                            <div key={group.title}>
                                <h4 className="font-heading text-sm font-semibold text-white uppercase tracking-wider mb-4">
                                    {group.title}
                                </h4>
                                <ul className="space-y-2.5">
                                    {group.links.map((link) => (
                                        <li key={link}>
                                            <motion.a
                                                href="#"
                                                whileHover={{ x: 4 }}
                                                className="font-body text-sm text-zinc-500 hover:text-zinc-300 transition-colors duration-300 inline-block"
                                            >
                                                {link}
                                            </motion.a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Copyright Bar */}
            <div className="border-t border-white/5 py-6">
                <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="font-body text-xs text-zinc-600">
                        © {new Date().getFullYear()} LANVINS OFC. All rights reserved.
                    </p>
                    <p className="font-body text-xs text-zinc-600 flex items-center gap-1">
                        Crafted with <Heart size={12} className="text-hot-pink" /> in Lagos
                    </p>
                </div>
            </div>
        </footer>
    );
}
