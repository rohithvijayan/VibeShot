'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Smartphone, Palette, Download } from 'lucide-react';
import { useEditorStore } from '@/store/editorStore';
import FrameSelector from './FrameSelector';
import ColorPicker from './ColorPicker';

interface ControlPanelProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    stageRef: React.RefObject<any>;
}

export default function ControlPanel({ stageRef }: ControlPanelProps) {
    const [showFrameSelector, setShowFrameSelector] = useState(false);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { setImage, image } = useEditorStore();

    const handleUpload = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImage(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDownload = () => {
        if (!stageRef.current) return;

        const dataURL = stageRef.current.toDataURL({
            pixelRatio: 2,
            mimeType: 'image/png',
        });

        const link = document.createElement('a');
        link.download = 'vibeshot-export.png';
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30"
        >
            <div className="glass rounded-2xl p-2 flex items-center gap-2 shadow-xl">
                {/* Upload Button */}
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                />
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUpload}
                    className="control-btn"
                >
                    <UploadCloud className="w-4 h-4" />
                    <span>Upload</span>
                </motion.button>

                {/* Frame Selector */}
                <div className="relative">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            setShowFrameSelector(!showFrameSelector);
                            setShowColorPicker(false);
                        }}
                        className={`control-btn ${showFrameSelector ? 'active' : ''}`}
                    >
                        <Smartphone className="w-4 h-4" />
                        <span>Frame</span>
                    </motion.button>
                    <FrameSelector
                        isOpen={showFrameSelector}
                        onClose={() => setShowFrameSelector(false)}
                    />
                </div>

                {/* Color Picker */}
                <div className="relative">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            setShowColorPicker(!showColorPicker);
                            setShowFrameSelector(false);
                        }}
                        className={`control-btn ${showColorPicker ? 'active' : ''}`}
                    >
                        <Palette className="w-4 h-4" />
                        <span>Background</span>
                    </motion.button>
                    <ColorPicker
                        isOpen={showColorPicker}
                        onClose={() => setShowColorPicker(false)}
                    />
                </div>

                {/* Divider */}
                <div className="w-px h-8 bg-slate-200 mx-1" />

                {/* Download Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownload}
                    disabled={!image}
                    className={`control-btn ${image
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent'
                        : 'opacity-50 cursor-not-allowed'
                        }`}
                >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                </motion.button>
            </div>
        </motion.div>
    );
}
