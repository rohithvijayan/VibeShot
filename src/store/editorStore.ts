import { create } from 'zustand';

export type FrameType = 'iphone15' | 'pixel' | 'macbook';

export interface VibeData {
    caption: string;
    captionColor: string;
    backgroundType: string;
    backgroundColors: string[];
}

export interface EditorState {
    // Image state
    image: string | null;
    frame: FrameType;
    background: string;
    scale: number;
    imagePosition: { x: number; y: number };
    imageScale: number;

    // Vibe/AI state
    caption: string | null;
    captionColor: string;
    isGenerating: boolean;
    lastVibePrompt: string | null;

    // Actions
    setImage: (url: string | null) => void;
    setFrame: (frame: FrameType) => void;
    setBackground: (bg: string) => void;
    setScale: (scale: number) => void;
    setImagePosition: (pos: { x: number; y: number }) => void;
    setImageScale: (scale: number) => void;
    setCaption: (text: string | null, color?: string) => void;
    setVibe: (vibeData: VibeData, prompt?: string) => void;
    setIsGenerating: (loading: boolean) => void;
    resetEditor: () => void;
}

const initialState = {
    image: null,
    frame: 'iphone15' as FrameType,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    scale: 1,
    imagePosition: { x: 0, y: 0 },
    imageScale: 1,
    caption: null,
    captionColor: '#ffffff',
    isGenerating: false,
    lastVibePrompt: null,
};

export const useEditorStore = create<EditorState>((set) => ({
    ...initialState,

    setImage: (url) => set({ image: url }),
    setFrame: (frame) => set({ frame }),
    setBackground: (newBg) => set({ background: newBg }),
    setScale: (scale) => set({ scale }),
    setImagePosition: (pos) => set({ imagePosition: pos }),
    setImageScale: (scale) => set({ imageScale: scale }),

    setCaption: (text, color) => set((state) => ({
        caption: text,
        captionColor: color || state.captionColor,
    })),

    setVibe: (vibeData, prompt) => set({
        caption: vibeData.caption,
        captionColor: vibeData.captionColor,
        background: `linear-gradient(135deg, ${vibeData.backgroundColors[0]} 0%, ${vibeData.backgroundColors[1]} 100%)`,
        lastVibePrompt: prompt || null,
    }),

    setIsGenerating: (loading) => set({ isGenerating: loading }),

    resetEditor: () => set(initialState),
}));
