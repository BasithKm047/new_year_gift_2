import { motion } from 'framer-motion'

export function VideoSection() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-5xl mx-auto my-12 p-4"
        >
            <div className="text-center mb-8 space-y-2">
                <p className="text-rose-300 font-medium animate-pulse flex items-center justify-center gap-2">
                    <span>🎧</span> Use headphones for the best experience
                </p>
                <p className="text-slate-400 text-sm">Tap the play button below</p>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-black/40 backdrop-blur-sm aspect-video">
                <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/u44tWWhdnes?si=StartWithLove"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                ></iframe>
            </div>
            <p className="text-center text-slate-400 mt-6 text-sm uppercase tracking-widest">
                A special message for you
            </p>
        </motion.div>
    )
}
