'use client';

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <div className="text-center pt-32 pb-12 px-6">
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 text-sm font-medium text-blue-700 mb-6">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                    AI-Powered Screenshot Editor
                </span>
            </motion.div>

            <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 max-w-4xl mx-auto leading-tight"
            >
                Turn Boring Screenshots into{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Viral Assets
                </span>
            </motion.h1>

            <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
                className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
            >
                Drop your screenshot, pick a device frame, choose a stunning background,
                and download your marketing-ready image in seconds.
            </motion.p>
        </div>
    );
}
