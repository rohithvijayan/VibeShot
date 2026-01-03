export interface FrameConfig {
    name: string;
    width: number;
    height: number;
    screenWidth: number;
    screenHeight: number;
    screenOffsetX: number;
    screenOffsetY: number;
    cornerRadius: number;
    frameColor: string;
    bezelWidth: number;
}

export const frames: Record<string, FrameConfig> = {
    iphone15: {
        name: 'iPhone 15 Pro',
        width: 300,
        height: 620,
        screenWidth: 276,
        screenHeight: 596,
        screenOffsetX: 12,
        screenOffsetY: 12,
        cornerRadius: 48,
        frameColor: '#1a1a1a',
        bezelWidth: 12,
    },
    pixel: {
        name: 'Pixel 8',
        width: 290,
        height: 600,
        screenWidth: 270,
        screenHeight: 580,
        screenOffsetX: 10,
        screenOffsetY: 10,
        cornerRadius: 40,
        frameColor: '#2a2a2a',
        bezelWidth: 10,
    },
    macbook: {
        name: 'MacBook Pro',
        width: 700,
        height: 450,
        screenWidth: 660,
        screenHeight: 412,
        screenOffsetX: 20,
        screenOffsetY: 14,
        cornerRadius: 16,
        frameColor: '#c0c0c0',
        bezelWidth: 20,
    },
};

export const backgroundPresets = [
    { name: 'Purple Dream', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { name: 'Ocean Blue', value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { name: 'Sunset', value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { name: 'Forest', value: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' },
    { name: 'Midnight', value: 'linear-gradient(135deg, #232526 0%, #414345 100%)' },
    { name: 'Rose', value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { name: 'Sky', value: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
    { name: 'Fire', value: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)' },
];

export const solidColors = [
    '#ffffff',
    '#f8fafc',
    '#e2e8f0',
    '#1e293b',
    '#0f172a',
    '#000000',
    '#3b82f6',
    '#8b5cf6',
    '#ec4899',
    '#10b981',
    '#f59e0b',
    '#ef4444',
];
