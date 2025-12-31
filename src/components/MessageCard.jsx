import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

export function MessageCard() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-2xl mx-auto p-8 my-12 relative"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-purple-600/20 backdrop-blur-xl rounded-3xl -z-10" />
            <div className="absolute inset-0 bg-white/5 rounded-3xl border border-white/10 -z-10" />

            <div className="text-center space-y-6">
                <Heart className="w-12 h-12 text-rose-400 mx-auto animate-pulse" fill="currentColor" />
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-200 to-rose-400">
                    Dearest Shifana,
                </h2>
                <p className="text-lg leading-relaxed text-slate-200 font-light italic">
                    "As we step into this New Year, I want you to know how much you mean to me.
                    Every moment with you is a gift I cherish. May this year bring you as much
                    joy, love, and laughter as you've brought into my life.
                    When i saw you for the first time, i was so happy. I never thought that i 
                    would be so lucky to have you in my life.   
                    
                    "
                </p>
                <p className="text-xl font-bold text-rose-300 pt-4">
                    With all my love,<br />
                    Basith
                </p>
            </div>
        </motion.div>
    )
}
