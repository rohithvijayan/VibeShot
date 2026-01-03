'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { frames, FrameConfig } from '@/lib/frames';
import { useEditorStore, FrameType } from '@/store/editorStore';

interface FrameSelectorProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function FrameSelector({ isOpen, onClose }: FrameSelectorProps) {
    const { frame, setFrame } = useEditorStore();

    const handleSelect = (frameKey: FrameType) => {
        setFrame(frameKey);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40"
                    />

                    {/* Popup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50"
                    >
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 min-w-[280px]">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-slate-900">Select Device Frame</h3>
                                <button
                                    onClick={onClose}
                                    className="p-1 rounded-lg hover:bg-slate-100 transition-colors"
                                >
                                    <X className="w-4 h-4 text-slate-500" />
                                </button>
                            </div>

                            <div className="space-y-2">
                                {Object.entries(frames).map(([key, config]: [string, FrameConfig]) => (
                                    <button
                                        key={key}
                                        onClick={() => handleSelect(key as FrameType)}
                                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${frame === key
                                                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                                                : 'hover:bg-slate-50 text-slate-700'
                                            }`}
                                    >
                                        <div
                                            className={`w-8 h-12 rounded-lg border-2 ${frame === key ? 'border-white/50' : 'border-slate-300'
                                                }`}
                                            style={{
                                                backgroundColor: frame === key ? 'rgba(255,255,255,0.2)' : config.frameColor,
                                                borderRadius: key === 'macbook' ? '4px' : '8px',
                                                width: key === 'macbook' ? '48px' : '32px',
                                                height: key === 'macbook' ? '32px' : '48px',
                                            }}
                                        />
                                        <div className="text-left">
                                            <div className="font-medium">{config.name}</div>
                                            <div className={`text-xs ${frame === key ? 'text-white/70' : 'text-slate-500'}`}>
                                                {config.width} × {config.height}
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
