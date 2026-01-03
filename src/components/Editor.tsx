'use client';

import dynamic from 'next/dynamic';
import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Smartphone, Monitor, Tablet } from 'lucide-react';
import { useEditorStore } from '@/store/editorStore';
import ControlPanel from './ControlPanel';
import VibeInput from './VibeInput';
import Konva from 'konva';

// Dynamic import for EditorCanvas (react-konva doesn't work with SSR)
const EditorCanvas = dynamic(() => import('./EditorCanvas'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center">
            <div className="animate-pulse text-slate-400">Loading canvas...</div>
        </div>
    ),
});

export default function Editor() {
    const stageRef = useRef<Konva.Stage | null>(null);
    const [isDragOver, setIsDragOver] = useState(false);
    const { image, setImage } = useEditorStore();

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);

        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImage(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    }, [setImage]);

    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
            className="relative max-w-5xl mx-auto px-6"
        >
            {/* Floating Device Icons */}
            <motion.div
                className="absolute -left-8 top-1/4 float-animation"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
            >
                <div className="w-14 h-14 rounded-2xl bg-white shadow-lg shadow-blue-500/10 flex items-center justify-center border border-slate-100">
                    <Smartphone className="w-6 h-6 text-blue-500" />
                </div>
            </motion.div>

            <motion.div
                className="absolute -right-8 top-1/3 float-animation-reverse"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
            >
                <div className="w-14 h-14 rounded-2xl bg-white shadow-lg shadow-purple-500/10 flex items-center justify-center border border-slate-100">
                    <Monitor className="w-6 h-6 text-purple-500" />
                </div>
            </motion.div>

            <motion.div
                className="absolute -right-4 bottom-1/4 float-animation-slow"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
            >
                <div className="w-12 h-12 rounded-xl bg-white shadow-lg shadow-pink-500/10 flex items-center justify-center border border-slate-100">
                    <Tablet className="w-5 h-5 text-pink-500" />
                </div>
            </motion.div>

            {/* Main Editor Card */}
            <div
                className={`premium-card relative overflow-hidden transition-all duration-300 ${isDragOver ? 'ring-4 ring-blue-400 ring-opacity-50 scale-[1.01]' : ''
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {/* Drag Overlay */}
                {isDragOver && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 z-20 bg-blue-500/10 backdrop-blur-sm flex items-center justify-center"
                    >
                        <div className="text-center">
                            <motion.div
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                transition={{ repeat: Infinity, repeatType: 'reverse', duration: 0.5 }}
                                className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-blue-500 flex items-center justify-center"
                            >
                                <UploadCloud className="w-10 h-10 text-white" />
                            </motion.div>
                            <p className="text-xl font-semibold text-blue-600">Drop Screenshot Here</p>
                        </div>
                    </motion.div>
                )}

                {/* Canvas Container */}
                <div className="relative" style={{ minHeight: '550px' }}>
                    {/* Empty State */}
                    {!image && (
                        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                            <div className="text-center p-8">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center border border-slate-200">
                                    <UploadCloud className="w-8 h-8 text-slate-400" />
                                </div>
                                <p className="text-slate-600 font-medium mb-2">Drag & drop a screenshot here</p>
                                <p className="text-slate-400 text-sm">or use the Upload button below</p>
                            </div>
                        </div>
                    )}


                    {/* Konva Canvas */}
                    <EditorCanvas stageRef={stageRef} />
                </div>

                {/* Vibe Input - AI Magic Bar */}
                <div className="px-6 pt-4">
                    <VibeInput />
                </div>

                {/* Control Panel */}
                <ControlPanel stageRef={stageRef} />
            </div>
        </motion.div>
    );
}
