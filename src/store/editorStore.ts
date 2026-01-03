import { create } from 'zustand';

export type FrameType = 'iphone15' | 'pixel' | 'macbook';

export interface EditorState {
    image: string | null;
    frame: FrameType;
    background: string;
    scale: number;
    imagePosition: { x: number; y: number };
    imageScale: number;

    // Actions
    setImage: (url: string | null) => void;
    setFrame: (frame: FrameType) => void;
    setBackground: (bg: string) => void;
    setScale: (scale: number) => void;
    setImagePosition: (pos: { x: number; y: number }) => void;
    setImageScale: (scale: number) => void;
    resetEditor: () => void;
}

const initialState = {
    image: null,
    frame: 'iphone15' as FrameType,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    scale: 1,
    imagePosition: { x: 0, y: 0 },
    imageScale: 1,
};

export const useEditorStore = create<EditorState>((set) => ({
    ...initialState,

    setImage: (url) => set({ image: url }),
    setFrame: (frame) => set({ frame }),
    setBackground: (newBg) => set({ background: newBg }),
    setScale: (scale) => set({ scale }),
    setImagePosition: (pos) => set({ imagePosition: pos }),
    setImageScale: (scale) => set({ imageScale: scale }),
    resetEditor: () => set(initialState),
}));
