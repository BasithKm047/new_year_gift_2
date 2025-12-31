import { motion } from 'framer-motion'
import { Gift } from 'lucide-react'

export function GiftBox({ onClick }) {
    return (
        <motion.div
            className="relative cursor-pointer group"
            onClick={onClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
            <motion.div
                className="text-rose-500 w-64 h-64 flex items-center justify-center bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20"
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, -5, 5, 0]
                }}
                transition={{
                    y: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    },
                    rotate: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                }}
            >
                <Gift size={120} strokeWidth={1} />
            </motion.div>
            <motion.div
                className="absolute -bottom-10 left-0 right-0 text-center text-rose-300 font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity"
            >
                Click to Open
            </motion.div>
        </motion.div>
    )
}
