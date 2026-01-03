'use client';

import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { useEditorStore, VibeData } from '@/store/editorStore';
import { toast } from 'sonner';

export default function VibeInput() {
    const [prompt, setPrompt] = useState('');
    const [isRateLimited, setIsRateLimited] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const { isGenerating, setIsGenerating, setVibe, background } = useEditorStore();

    const handleGenerate = useCallback(async () => {
        if (!prompt.trim() || isGenerating || isRateLimited) return;

        setIsGenerating(true);
        setIsRateLimited(true);

        try {
            const response = await fetch('/api/generate-vibe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userPrompt: prompt,
                    currentVibe: background,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to generate vibe');
            }

            const vibeData: VibeData = await response.json();

            // Apply the vibe to the store
            setVibe(vibeData, prompt);

            // Show success toast
            toast.success(`Vibe applied: "${vibeData.caption}"`, {
                duration: 3000,
                className: 'vibe-toast',
            });

            // Clear input
            setPrompt('');

        } catch (error) {
            console.error('Error generating vibe:', error);
            toast.error('Failed to generate vibe. Please try again.', {
                duration: 3000,
            });
        } finally {
            setIsGenerating(false);

            // Rate limit: Re-enable after 5 seconds
            setTimeout(() => {
                setIsRateLimited(false);
            }, 5000);
        }
    }, [prompt, isGenerating, isRateLimited, background, setIsGenerating, setVibe]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
    };

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="w-full max-w-lg mx-auto mb-4"
        >
            <div
                className={`
          relative flex items-center gap-2
          bg-white/80 backdrop-blur-md
          rounded-full shadow-lg
          border transition-all duration-300
          ${isGenerating
                        ? 'border-blue-400 ring-2 ring-blue-400/30 vibe-input-loading'
                        : 'border-slate-200 hover:border-slate-300'
                    }
        `}
            >
                {/* Shimmer overlay when loading */}
                <AnimatePresence>
                    {isGenerating && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
                        >
                            <div className="shimmer-effect" />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Input field */}
                <input
                    ref={inputRef}
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Describe your vibe (e.g., 'Dark mode crypto app')..."
                    disabled={isGenerating}
                    className="
            flex-1 px-5 py-3.5
            bg-transparent
            text-slate-900 placeholder:text-slate-400
            text-sm font-medium
            focus:outline-none
            disabled:opacity-50
          "
                />

                {/* Generate button */}
                <motion.button
                    whileHover={{ scale: isGenerating || isRateLimited ? 1 : 1.05 }}
                    whileTap={{ scale: isGenerating || isRateLimited ? 1 : 0.95 }}
                    onClick={handleGenerate}
                    disabled={isGenerating || isRateLimited || !prompt.trim()}
                    className={`
            relative mr-2
            w-10 h-10 rounded-full
            flex items-center justify-center
            transition-all duration-300
            ${isGenerating || isRateLimited || !prompt.trim()
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md hover:shadow-lg'
                        }
          `}
                >
                    {isGenerating ? (
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                            <Loader2 className="w-5 h-5" />
                        </motion.div>
                    ) : (
                        <motion.div
                            animate={prompt.trim() ? { rotate: [0, 15, -15, 0] } : {}}
                            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                        >
                            <Sparkles className="w-5 h-5" />
                        </motion.div>
                    )}
                </motion.button>
            </div>

            {/* Helper text */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-center text-xs text-slate-400 mt-2"
            >
                {isRateLimited && !isGenerating
                    ? 'Please wait a moment before generating again...'
                    : 'Press Enter or click the sparkle to generate your vibe ✨'
                }
            </motion.p>
        </motion.div>
    );
}
