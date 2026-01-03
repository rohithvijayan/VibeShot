'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { Stage, Layer, Rect, Image as KonvaImage, Group, Text } from 'react-konva';
import Konva from 'konva';
import { useEditorStore } from '@/store/editorStore';
import { frames } from '@/lib/frames';

interface EditorCanvasProps {
    stageRef: React.MutableRefObject<Konva.Stage | null>;
}

// Helper to parse gradient string
function parseGradient(gradientStr: string): { type: 'solid' | 'gradient'; colors: string[] } {
    if (gradientStr.startsWith('linear-gradient')) {
        const colorMatches = gradientStr.match(/#[a-fA-F0-9]{6}/g);
        if (colorMatches && colorMatches.length >= 2) {
            return { type: 'gradient', colors: colorMatches };
        }
    }
    return { type: 'solid', colors: [gradientStr] };
}

export default function EditorCanvas({ stageRef }: EditorCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
    const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);

    const { image, frame, background, imagePosition, setImagePosition, caption, captionColor } = useEditorStore();
    const frameConfig = frames[frame];

    // Calculate canvas dimensions
    const canvasWidth = 900;
    const canvasHeight = 700;

    // Memoize frame positioning to prevent stale closures
    const framePositioning = useMemo(() => ({
        centerX: (canvasWidth - frameConfig.width) / 2,
        centerY: (canvasHeight - frameConfig.height) / 2,
        screenOffsetX: frameConfig.screenOffsetX,
        screenOffsetY: frameConfig.screenOffsetY,
    }), [frameConfig.width, frameConfig.height, frameConfig.screenOffsetX, frameConfig.screenOffsetY]);

    // Handle container resize
    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                const scale = Math.min(rect.width / canvasWidth, rect.height / canvasHeight, 1);
                setDimensions({
                    width: canvasWidth * scale,
                    height: canvasHeight * scale,
                });
            }
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // Load image when URL changes
    useEffect(() => {
        if (image) {
            const img = new window.Image();
            img.crossOrigin = 'Anonymous';
            img.onload = () => {
                setLoadedImage(img);
                // Reset position when new image is loaded
                setImagePosition({ x: 0, y: 0 });
            };
            img.src = image;
        } else {
            setLoadedImage(null);
        }
    }, [image, setImagePosition]);

    // Reset image position when frame changes
    useEffect(() => {
        setImagePosition({ x: 0, y: 0 });
    }, [frame, setImagePosition]);

    // Handle image drag - use refs to avoid stale closures
    const handleDragEnd = useCallback((e: Konva.KonvaEventObject<DragEvent>) => {
        const { centerX, centerY, screenOffsetX, screenOffsetY } = framePositioning;
        setImagePosition({
            x: e.target.x() - centerX - screenOffsetX,
            y: e.target.y() - centerY - screenOffsetY,
        });
    }, [framePositioning, setImagePosition]);

    // Calculate image scale to fit frame
    const getImageScale = useCallback(() => {
        if (!loadedImage) return 1;
        const scaleX = frameConfig.screenWidth / loadedImage.width;
        const scaleY = frameConfig.screenHeight / loadedImage.height;
        return Math.max(scaleX, scaleY);
    }, [loadedImage, frameConfig.screenWidth, frameConfig.screenHeight]);

    const scale = dimensions.width / canvasWidth;
    const gradientInfo = parseGradient(background);
    const imageScale = getImageScale();

    // Use memoized positions
    const { centerX: frameCenterX, centerY: frameCenterY } = framePositioning;

    return (
        <div
            ref={containerRef}
            className="w-full h-full flex items-center justify-center"
            style={{ minHeight: '500px' }}
        >
            <Stage
                ref={stageRef}
                width={dimensions.width}
                height={dimensions.height}
                scaleX={scale}
                scaleY={scale}
                style={{ borderRadius: '16px', overflow: 'hidden' }}
            >
                {/* Background Layer */}
                <Layer>
                    {gradientInfo.type === 'gradient' ? (
                        <Rect
                            x={0}
                            y={0}
                            width={canvasWidth}
                            height={canvasHeight}
                            fillLinearGradientStartPoint={{ x: 0, y: 0 }}
                            fillLinearGradientEndPoint={{ x: canvasWidth, y: canvasHeight }}
                            fillLinearGradientColorStops={[0, gradientInfo.colors[0], 1, gradientInfo.colors[1]]}
                        />
                    ) : (
                        <Rect
                            x={0}
                            y={0}
                            width={canvasWidth}
                            height={canvasHeight}
                            fill={gradientInfo.colors[0]}
                        />
                    )}
                </Layer>

                {/* Device Frame & Screenshot Layer */}
                <Layer key={frame}>
                    {/* Device frame shadow */}
                    <Rect
                        x={frameCenterX + 8}
                        y={frameCenterY + 16}
                        width={frameConfig.width}
                        height={frameConfig.height}
                        cornerRadius={frameConfig.cornerRadius}
                        fill="rgba(0, 0, 0, 0.2)"
                        filters={[Konva.Filters.Blur]}
                        blurRadius={20}
                    />

                    {/* Device frame outer */}
                    <Rect
                        x={frameCenterX}
                        y={frameCenterY}
                        width={frameConfig.width}
                        height={frameConfig.height}
                        cornerRadius={frameConfig.cornerRadius}
                        fill={frameConfig.frameColor}
                    />

                    {/* Screen area (clipped) */}
                    <Group
                        clipFunc={(ctx) => {
                            ctx.beginPath();
                            const x = frameCenterX + frameConfig.screenOffsetX;
                            const y = frameCenterY + frameConfig.screenOffsetY;
                            const w = frameConfig.screenWidth;
                            const h = frameConfig.screenHeight;
                            const r = Math.max(0, frameConfig.cornerRadius - frameConfig.bezelWidth);

                            // Rounded rectangle path
                            ctx.moveTo(x + r, y);
                            ctx.lineTo(x + w - r, y);
                            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
                            ctx.lineTo(x + w, y + h - r);
                            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
                            ctx.lineTo(x + r, y + h);
                            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
                            ctx.lineTo(x, y + r);
                            ctx.quadraticCurveTo(x, y, x + r, y);
                            ctx.closePath();
                        }}
                    >
                        {/* Screen background */}
                        <Rect
                            x={frameCenterX + frameConfig.screenOffsetX}
                            y={frameCenterY + frameConfig.screenOffsetY}
                            width={frameConfig.screenWidth}
                            height={frameConfig.screenHeight}
                            cornerRadius={Math.max(0, frameConfig.cornerRadius - frameConfig.bezelWidth)}
                            fill="#1a1a1a"
                        />

                        {/* User screenshot */}
                        {loadedImage && (
                            <KonvaImage
                                key={`${frame}-${image}`}
                                image={loadedImage}
                                x={frameCenterX + frameConfig.screenOffsetX + imagePosition.x}
                                y={frameCenterY + frameConfig.screenOffsetY + imagePosition.y}
                                width={loadedImage.width * imageScale}
                                height={loadedImage.height * imageScale}
                                draggable
                                onDragEnd={handleDragEnd}
                            />
                        )}
                    </Group>

                    {/* Dynamic Island / Notch for iPhone */}
                    {frame === 'iphone15' && (
                        <Rect
                            x={frameCenterX + frameConfig.width / 2 - 60}
                            y={frameCenterY + frameConfig.screenOffsetY + 12}
                            width={120}
                            height={36}
                            cornerRadius={18}
                            fill="#000000"
                        />
                    )}

                    {/* Camera for Pixel */}
                    {frame === 'pixel' && (
                        <Rect
                            x={frameCenterX + frameConfig.width / 2 - 8}
                            y={frameCenterY + frameConfig.screenOffsetY + 10}
                            width={16}
                            height={16}
                            cornerRadius={8}
                            fill="#000000"
                        />
                    )}

                    {/* MacBook camera/notch */}
                    {frame === 'macbook' && (
                        <Rect
                            x={frameCenterX + frameConfig.width / 2 - 4}
                            y={frameCenterY + 4}
                            width={8}
                            height={8}
                            cornerRadius={4}
                            fill="#333333"
                        />
                    )}

                    {/* AI Generated Caption */}
                    {caption && (
                        <Text
                            text={caption}
                            x={0}
                            y={frameCenterY + frameConfig.height + 30}
                            width={canvasWidth}
                            align="center"
                            fontSize={32}
                            fontFamily="Inter, system-ui, sans-serif"
                            fontStyle="bold"
                            fill={captionColor}
                            shadowColor="rgba(0,0,0,0.3)"
                            shadowBlur={10}
                            shadowOffsetY={4}
                        />
                    )}
                </Layer>
            </Stage>
        </div>
    );
}
