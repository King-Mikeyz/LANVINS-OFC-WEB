import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Collections', href: '#lookbook' },
    { label: 'Manifesto', href: '#manifesto' },
    { label: 'Atelier', href: '#features' },
    { label: 'Contact', href: '#footer' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
                    ? 'bg-stone-black/70 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/30'
                    : 'bg-transparent'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="relative group">
                    <span className="font-heading text-2xl md:text-3xl font-bold tracking-wider text-white">
                        LANVINS
                    </span>
                    <span className="font-heading text-2xl md:text-3xl font-bold tracking-wider text-neon-green ml-2">
                        OFC
                    </span>
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-neon-green transition-all duration-500 group-hover:w-full" />
                </a>

                {/* Desktop Links */}
                <ul className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <motion.a
                                href={link.href}
                                whileHover={{ y: -2 }}
                                className="relative font-body text-sm text-zinc-400 hover:text-white tracking-wide uppercase transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-neon-green hover:after:w-full after:transition-all after:duration-300"
                            >
                                {link.label}
                            </motion.a>
                        </li>
                    ))}
                </ul>

                {/* CTA + Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <motion.a
                        href="#footer"
                        whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(57,255,20,0.3)' }}
                        whileTap={{ scale: 0.95 }}
                        className="hidden md:inline-flex items-center px-6 py-2.5 rounded-full bg-neon-green text-stone-black font-heading font-semibold text-sm tracking-wide hover:bg-neon-green/90 transition-colors duration-300"
                    >
                        Book Styling
                    </motion.a>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden text-white p-2"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                        className="lg:hidden bg-stone-black/95 backdrop-blur-2xl border-t border-white/5 overflow-hidden"
                    >
                        <ul className="flex flex-col items-center gap-6 py-8">
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.label}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="font-heading text-lg text-zinc-300 hover:text-neon-green tracking-widest uppercase transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </motion.li>
                            ))}
                            <motion.li
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <a
                                    href="#footer"
                                    onClick={() => setMobileOpen(false)}
                                    className="inline-flex items-center px-8 py-3 rounded-full bg-neon-green text-stone-black font-heading font-semibold text-sm tracking-wide"
                                >
                                    Book Styling
                                </a>
                            </motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
