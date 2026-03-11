import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
};

const childVariants = {
    hidden: { opacity: 0, y: 60, filter: 'blur(8px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { type: 'spring', stiffness: 80, damping: 20 },
    },
};

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative h-screen w-full flex items-center overflow-hidden bg-stone-black"
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <motion.img
                    initial={{ scale: 1.15, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.45 }}
                    transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1920&q=80&fit=crop"
                    alt="High fashion model in avant-garde streetwear"
                    className="w-full h-full object-cover object-center"
                />
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-stone-black via-stone-black/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-black via-transparent to-stone-black/40" />
            </div>

            {/* Animated Grid Accent */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
            }} />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-3xl"
                >
                    {/* Eyebrow */}
                    <motion.div variants={childVariants} className="flex items-center gap-3 mb-6">
                        <span className="h-px w-12 bg-neon-green" />
                        <span className="font-body text-sm text-neon-green uppercase tracking-[0.3em]">
                            Alté Fashion House — Est. 2020
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={childVariants}
                        className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-white"
                    >
                        Redefining
                        <br />
                        <span className="bg-gradient-to-r from-neon-green via-electric-blue to-hot-pink bg-clip-text text-transparent">
                            Fashion
                        </span>
                        <br />
                        Culture.
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p
                        variants={childVariants}
                        className="mt-6 md:mt-8 text-lg md:text-xl text-zinc-400 max-w-xl leading-relaxed font-body"
                    >
                        Where pan-African streetwear meets avant-garde couture.
                        Unapologetically bold. Uncompromisingly authentic.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div variants={childVariants} className="mt-8 md:mt-10 flex flex-wrap items-center gap-4">
                        <motion.a
                            href="#lookbook"
                            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(57,255,20,0.35)' }}
                            whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-neon-green text-stone-black font-heading font-bold text-sm md:text-base tracking-wide"
                        >
                            View Collections
                            <ArrowDownRight size={18} />
                        </motion.a>

                        <motion.a
                            href="#manifesto"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-heading font-medium text-sm md:text-base tracking-wide hover:border-white/40 transition-colors duration-300"
                        >
                            Our Story
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-xs text-zinc-500 uppercase tracking-widest font-body">Scroll</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        className="w-5 h-8 rounded-full border border-zinc-600 flex justify-center pt-1.5"
                    >
                        <div className="w-1 h-2 rounded-full bg-neon-green" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
