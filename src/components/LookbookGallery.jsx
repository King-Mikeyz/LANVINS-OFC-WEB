import { motion } from 'framer-motion';

const collections = [
    {
        title: 'Neon Noir',
        season: 'SS26',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&fit=crop',
        accent: 'from-neon-green/80',
    },
    {
        title: 'Urban Ritual',
        season: 'FW25',
        image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80&fit=crop',
        accent: 'from-electric-blue/80',
    },
    {
        title: 'Alter Ego',
        season: 'SS25',
        image: 'https://images.unsplash.com/photo-1495385794356-15371f348c31?w=800&q=80&fit=crop',
        accent: 'from-hot-pink/80',
    },
    {
        title: 'Midnight Bloom',
        season: 'FW24',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80&fit=crop',
        accent: 'from-warm-gold/80',
    },
    {
        title: 'Static Youth',
        season: 'SS24',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&fit=crop',
        accent: 'from-neon-green/80',
    },
    {
        title: 'Chrome Hearts',
        season: 'Resort 24',
        image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80&fit=crop',
        accent: 'from-electric-blue/80',
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
};

export default function LookbookGallery() {
    return (
        <section id="lookbook" className="relative bg-stone-black py-24 md:py-32 overflow-hidden">
            {/* Accent Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-green/3 rounded-full blur-[200px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
                {/* Section Header */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="mb-16"
                >
                    <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                        <span className="h-px w-12 bg-electric-blue" />
                        <span className="font-body text-sm text-electric-blue uppercase tracking-[0.3em]">
                            Lookbook
                        </span>
                    </motion.div>
                    <motion.h2
                        variants={fadeUp}
                        className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white"
                    >
                        The{' '}
                        <span className="bg-gradient-to-r from-electric-blue to-neon-green bg-clip-text text-transparent">
                            Collections
                        </span>
                    </motion.h2>
                </motion.div>

                {/* Masonry Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                    {collections.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-40px' }}
                            variants={fadeUp}
                            className="break-inside-avoid"
                        >
                            <motion.div
                                whileHover={{ y: -6 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                className={`group relative overflow-hidden rounded-2xl bg-stone-dark border border-white/5 cursor-pointer ${i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/5]'
                                    }`}
                            >
                                {/* Image */}
                                <motion.img
                                    src={item.image}
                                    alt={`${item.title} collection — LANVINS OFC`}
                                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out"
                                    whileHover={{ scale: 1.08 }}
                                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                                />

                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-stone-dark group-hover:bg-transparent transition-colors duration-700" />

                                {/* Gradient Overlay on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-t ${item.accent} to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-700`} />

                                {/* Content */}
                                <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8">
                                    <span className="self-end font-body text-xs text-zinc-500 group-hover:text-white/70 tracking-widest uppercase transition-colors duration-500">
                                        {item.season}
                                    </span>

                                    <div>
                                        <h3 className="font-heading text-2xl md:text-3xl font-bold text-zinc-600 group-hover:text-white transition-colors duration-500 tracking-wide">
                                            {item.title}
                                        </h3>
                                        <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                            <span className="font-body text-sm text-white/70">View Collection</span>
                                            <span className="text-neon-green">→</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
