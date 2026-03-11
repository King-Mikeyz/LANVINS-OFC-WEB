import { motion } from 'framer-motion';
import { Sparkles, Gem, Globe } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 100, damping: 20, delay: i * 0.15 },
    }),
};

const pillars = [
    {
        icon: Sparkles,
        title: 'Avant-Garde Vision',
        text: 'Pushing boundaries with experimental silhouettes, unconventional materials, and fearless design language.',
    },
    {
        icon: Gem,
        title: 'Bespoke Couture',
        text: 'Every piece is a conversation — meticulously handcrafted to reflect your unique identity and story.',
    },
    {
        icon: Globe,
        title: 'Pan-African Roots',
        text: 'Drawing from the rich tapestry of African artistry, weaving heritage into modern street culture.',
    },
];

export default function AboutManifesto() {
    return (
        <section
            id="manifesto"
            className="relative bg-stone-black py-24 md:py-32 overflow-hidden"
        >
            {/* Accent Glow */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-electric-blue/5 rounded-full blur-[160px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-hot-pink/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
                {/* Section Header */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                            <span className="h-px w-12 bg-hot-pink" />
                            <span className="font-body text-sm text-hot-pink uppercase tracking-[0.3em]">
                                The Manifesto
                            </span>
                        </motion.div>

                        <motion.h2
                            variants={fadeUp}
                            custom={1}
                            className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white"
                        >
                            5+ Years of
                            <br />
                            <span className="bg-gradient-to-r from-hot-pink to-warm-gold bg-clip-text text-transparent">
                                Alté Culture
                            </span>
                        </motion.h2>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                        className="lg:pt-8"
                    >
                        <motion.p
                            variants={fadeUp}
                            custom={1}
                            className="text-lg text-zinc-400 leading-relaxed font-body"
                        >
                            LANVINS OFC was born from the streets, shaped by culture, and refined
                            through obsession. For over five years, we&apos;ve been the bridge between
                            the raw, unfiltered energy of the alté movement and the precision of
                            high-fashion construction.
                        </motion.p>
                        <motion.p
                            variants={fadeUp}
                            custom={2}
                            className="mt-4 text-lg text-zinc-400 leading-relaxed font-body"
                        >
                            Our pieces aren&apos;t just clothing — they&apos;re declarations. Every stitch,
                            every cut, every colorway is deliberate. We exist for those who refuse
                            to blend in.
                        </motion.p>
                    </motion.div>
                </div>

                {/* Pillars Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {pillars.map((pillar, i) => (
                        <motion.article
                            key={pillar.title}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-60px' }}
                            variants={fadeUp}
                            custom={i}
                            whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300 } }}
                            className="group relative p-8 rounded-2xl bg-stone-dark/60 border border-white/5 hover:border-white/10 transition-colors duration-500 overflow-hidden"
                        >
                            {/* Hover Glow */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-hot-pink/5 via-transparent to-electric-blue/5 pointer-events-none" />

                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-hot-pink/10 transition-colors duration-500">
                                    <pillar.icon size={24} className="text-hot-pink" />
                                </div>
                                <h3 className="font-heading text-xl font-semibold text-white mb-3 tracking-wide">
                                    {pillar.title}
                                </h3>
                                <p className="font-body text-zinc-400 leading-relaxed text-sm">
                                    {pillar.text}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
