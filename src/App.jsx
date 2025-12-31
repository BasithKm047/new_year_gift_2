import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GiftBox } from './components/GiftBox'
import { VideoSection } from './components/VideoSection'
import { MessageCard } from './components/MessageCard'
import { Stars } from 'lucide-react'

// Simple confetti effect component
const Confetti = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {[...Array(50)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: -20, x: Math.random() * window.innerWidth }}
                    animate={{ y: window.innerHeight + 20, rotate: 360 }}
                    transition={{ duration: Math.random() * 2 + 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-2 h-2 bg-rose-400 rounded-full opacity-70"
                    style={{ left: Math.random() * 100 + '%' }}
                />
            ))}
        </div>
    )
}

function App() {
    const [giftOpened, setGiftOpened] = useState(false)
    const audioRef = useRef(null)

    const handleOpenPromise = () => {
        setGiftOpened(true);
        // Optional: Play music here if browser allows
        // if (audioRef.current) audioRef.current.play();
    }

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 overflow-x-hidden font-sans selection:bg-rose-500/30">
            <AnimatePresence>
                {!giftOpened ? (
                    <motion.div
                        exit={{ opacity: 0, scale: 1.5, filter: "blur(20px)" }}
                        transition={{ duration: 1 }}
                        className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden"
                    >
                        {/* Background decoration */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black z-0" />

                        <div className="z-10 text-center space-y-8">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-200 via-purple-200 to-rose-200 pb-2">
                                    For Shifana
                                </h1>
                                <p className="text-rose-200/60 mt-2 text-lg">Detailed with Love, by Basith</p>
                            </motion.div>

                            <div className="flex justify-center py-12">
                                <GiftBox onClick={handleOpenPromise} />
                            </div>

                            <p className="text-slate-500 text-sm animate-pulse">Tap the gift to unwrap</p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2, delay: 0.5 }}
                        className="relative min-h-screen"
                    >
                        <Confetti />

                        <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />

                        <header className="py-20 text-center relative z-10">
                            <motion.div
                                initial={{ scale: 0, rotate: -10 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            >
                                <Stars className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                            </motion.div>
                            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-yellow-500 filter drop-shadow-lg">
                                Happy New Year!
                            </h1>
                            <p className="text-2xl mt-4 text-amber-100/80 font-light">2026</p>
                        </header>

                        <main className="container mx-auto px-4 pb-32 relative z-10 space-y-20">
                            <VideoSection />
                            <MessageCard />
                            <footer className="text-center text-slate-500 pt-20">
                                <p>Made with ❤️ forever</p>
                            </footer>
                        </main>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default App
