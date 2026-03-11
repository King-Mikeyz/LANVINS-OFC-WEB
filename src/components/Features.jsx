import { motion } from 'framer-motion';
import { Palette, Scissors, Truck, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: Palette,
        title: 'Custom Colorways',
        text: 'Every piece can be tailored to your personal palette. Express yourself through exclusive color combinations.',
        color: 'text-neon-green',
        glow: 'group-hover:shadow-neon-green/10',
    },
    {
        icon: Scissors,
        title: 'Made to Measure',
        text: 'No two bodies are the same. Our bespoke process ensures every garment fits like it was born on you.',
        color: 'text-electric-blue',
        glow: 'group-hover:shadow-electric-blue/10',
    },
    {
        icon: Truck,
        title: 'Global Drops',
        text: 'We ship worldwide. Limited drops, exclusive access. Once it\'s gone, it\'s gone forever.',
        color: 'text-hot-pink',
        glow: 'group-hover:shadow-hot-pink/10',
    },
    {
        icon: ShieldCheck,
        title: 'Authenticity Guaranteed',
        text: 'Each LANVINS piece comes with a certificate of authenticity and a unique serial number.',
        color: 'text-warm-gold',
        glow: 'group-hover:shadow-warm-gold/10',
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

export default function Features() {
    return (
        <section id="features" className="relative bg-stone-dark/40 py-24 md:py-32 overflow-hidden">
            {/* Decorative Dividers */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
                {/* Section Header */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="text-center mb-16"
                >
                    <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
                        <span className="h-px w-12 bg-warm-gold" />
                        <span className="font-body text-sm text-warm-gold uppercase tracking-[0.3em]">
                            The Atelier
                        </span>
                        <span className="h-px w-12 bg-warm-gold" />
                    </motion.div>
                    <motion.h2
                        variants={fadeUp}
                        custom={1}
                        className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white"
                    >
                        Why{' '}
                        <span className="bg-gradient-to-r from-warm-gold to-hot-pink bg-clip-text text-transparent">
                            LANVINS
                        </span>
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        custom={2}
                        className="mt-4 text-zinc-400 text-lg max-w-2xl mx-auto font-body"
                    >
                        Every detail is intentional. Every experience is elevated.
                    </motion.p>
                </motion.div>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feat, i) => (
                        <motion.div
                            key={feat.title}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-40px' }}
                            variants={fadeUp}
                            custom={i}
                            whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300 } }}
                            className={`group relative p-8 rounded-2xl bg-stone-black/60 border border-white/5 hover:border-white/10 transition-all duration-500 ${feat.glow} hover:shadow-xl`}
                        >
                            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                <feat.icon size={28} className={feat.color} />
                            </div>
                            <h3 className="font-heading text-lg font-semibold text-white mb-3">
                                {feat.title}
                            </h3>
                            <p className="font-body text-sm text-zinc-400 leading-relaxed">
                                {feat.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
