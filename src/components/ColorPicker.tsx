'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { backgroundPresets, solidColors } from '@/lib/frames';
import { useEditorStore } from '@/store/editorStore';

interface ColorPickerProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ColorPicker({ isOpen, onClose }: ColorPickerProps) {
    const { background, setBackground } = useEditorStore();

    const handleSelect = (value: string) => {
        setBackground(value);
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
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 min-w-[320px]">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-slate-900">Background</h3>
                                <button
                                    onClick={onClose}
                                    className="p-1 rounded-lg hover:bg-slate-100 transition-colors"
                                >
                                    <X className="w-4 h-4 text-slate-500" />
                                </button>
                            </div>

                            {/* Gradient Presets */}
                            <div className="mb-4">
                                <div className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wide">
                                    Gradients
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                    {backgroundPresets.map((preset) => (
                                        <button
                                            key={preset.name}
                                            onClick={() => handleSelect(preset.value)}
                                            className="group relative"
                                            title={preset.name}
                                        >
                                            <div
                                                className={`w-12 h-12 rounded-xl transition-all ${background === preset.value
                                                        ? 'ring-2 ring-blue-500 ring-offset-2'
                                                        : 'hover:scale-110'
                                                    }`}
                                                style={{ background: preset.value }}
                                            />
                                            {background === preset.value && (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <Check className="w-5 h-5 text-white drop-shadow-lg" />
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Solid Colors */}
                            <div>
                                <div className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wide">
                                    Solid Colors
                                </div>
                                <div className="grid grid-cols-6 gap-2">
                                    {solidColors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => handleSelect(color)}
                                            className="group relative"
                                        >
                                            <div
                                                className={`w-10 h-10 rounded-lg transition-all border ${background === color
                                                        ? 'ring-2 ring-blue-500 ring-offset-2'
                                                        : 'hover:scale-110'
                                                    } ${color === '#ffffff' ? 'border-slate-200' : 'border-transparent'}`}
                                                style={{ backgroundColor: color }}
                                            />
                                            {background === color && (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <Check
                                                        className={`w-4 h-4 drop-shadow-lg ${color === '#ffffff' || color === '#f8fafc' || color === '#e2e8f0'
                                                                ? 'text-slate-900'
                                                                : 'text-white'
                                                            }`}
                                                    />
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
